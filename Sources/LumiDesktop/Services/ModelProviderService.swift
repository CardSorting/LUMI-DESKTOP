import Foundation
import SwiftUI
import Combine

/// Centralized service managing LLM Providers, API Keys, Dynamic OpenRouter Models,
/// Star Favorites, and Dual-Mode (Plan vs Act) Model Assignments.
@MainActor
public final class ModelProviderService: ObservableObject {
    public static let shared = ModelProviderService()

    // MARK: - Published State
    @Published public var activeModelId: String {
        didSet { UserDefaults.standard.set(activeModelId, forKey: "lumi_default_model") }
    }
    @Published public var planModeModelId: String {
        didSet { UserDefaults.standard.set(planModeModelId, forKey: "lumi_plan_mode_model") }
    }
    @Published public var actModeModelId: String {
        didSet { UserDefaults.standard.set(actModeModelId, forKey: "lumi_act_mode_model") }
    }
    @Published public var favoritedModelIds: Set<String> {
        didSet {
            UserDefaults.standard.set(Array(favoritedModelIds), forKey: "lumi_favorited_models")
        }
    }
    @Published public var dynamicOpenRouterModels: [LumiModel] = []
    @Published public var isSyncingOpenRouter: Bool = false
    @Published public var openRouterSyncError: String? = nil
    @Published public var openRouterLastSync: Date? = nil

    @Published public var thinkingBudgetTokens: Int {
        didSet { UserDefaults.standard.set(thinkingBudgetTokens, forKey: "lumi_thinking_budget") }
    }
    @Published public var reasoningEffort: String {
        didSet { UserDefaults.standard.set(reasoningEffort, forKey: "lumi_reasoning_effort") }
    }

    private let cacheFileName = "openrouter_models_cache.json"

    private init() {
        let savedDefault = UserDefaults.standard.string(forKey: "lumi_default_model") ?? LumiModel.defaultModel.id
        self.activeModelId = savedDefault
        self.planModeModelId = UserDefaults.standard.string(forKey: "lumi_plan_mode_model") ?? "anthropic/claude-3-7-sonnet"
        self.actModeModelId = UserDefaults.standard.string(forKey: "lumi_act_mode_model") ?? "gpt-5.6-terra"

        let savedFavorites = UserDefaults.standard.stringArray(forKey: "lumi_favorited_models") ?? [
            "gpt-5.6-terra",
            "anthropic/claude-3-7-sonnet",
            "deepseek/deepseek-r1",
            "google/gemini-2.5-pro",
            "groq/llama-3.3-70b-versatile"
        ]
        self.favoritedModelIds = Set(savedFavorites)

        self.thinkingBudgetTokens = UserDefaults.standard.object(forKey: "lumi_thinking_budget") as? Int ?? 8_000
        self.reasoningEffort = UserDefaults.standard.string(forKey: "lumi_reasoning_effort") ?? "medium"

        loadCachedOpenRouterModels()
    }

    // MARK: - All Available Models (Predefined + Dynamic Synced)

    public var allAvailableModels: [LumiModel] {
        var map: [String: LumiModel] = [:]
        for m in LumiModel.allPredefined {
            map[m.id] = m
        }
        for m in dynamicOpenRouterModels {
            if map[m.id] == nil {
                map[m.id] = m
            }
        }
        return Array(map.values).sorted { $0.name.localizedCaseInsensitiveCompare($1.name) == .orderedAscending }
    }

    public func resolveModel(for id: String) -> LumiModel {
        if let found = allAvailableModels.first(where: { $0.id == id }) {
            return found
        }
        // Fallback for custom model IDs
        return LumiModel(
            id: id,
            name: id.components(separatedBy: "/").last ?? id,
            provider: id.contains("/") ? .openrouter : .codex,
            contextWindowTokens: 128_000,
            maxOutputTokens: 8_192,
            description: "Custom dynamically loaded model (\(id))",
            isCustomOrDynamic: true
        )
    }

    // MARK: - Favorites Management

    public func isFavorite(modelId: String) -> Bool {
        favoritedModelIds.contains(modelId)
    }

    public func toggleFavorite(modelId: String) {
        if favoritedModelIds.contains(modelId) {
            favoritedModelIds.remove(modelId)
        } else {
            favoritedModelIds.insert(modelId)
        }
    }

    // MARK: - Provider API Keys & Base URLs

    public func getApiKey(for provider: ModelProviderId) -> String {
        UserDefaults.standard.string(forKey: "provider_key_\(provider.rawValue)") ?? ""
    }

    public func setApiKey(_ key: String, for provider: ModelProviderId) {
        let trimmed = key.trimmingCharacters(in: .whitespacesAndNewlines)
        UserDefaults.standard.set(trimmed, forKey: "provider_key_\(provider.rawValue)")
        objectWillChange.send()
    }

    public func getBaseUrl(for provider: ModelProviderId) -> String {
        let custom = UserDefaults.standard.string(forKey: "provider_baseurl_\(provider.rawValue)")
        if let custom = custom, !custom.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            return custom
        }
        return provider.defaultBaseUrl
    }

    public func setBaseUrl(_ url: String, for provider: ModelProviderId) {
        let trimmed = url.trimmingCharacters(in: .whitespacesAndNewlines)
        UserDefaults.standard.set(trimmed, forKey: "provider_baseurl_\(provider.rawValue)")
        objectWillChange.send()
    }

    public func isProviderConfigured(_ provider: ModelProviderId) -> Bool {
        if provider == .codex {
            return CodexAuthService.shared.profile.isAuthenticated
        }
        if provider == .ollama || provider == .lmstudio {
            return true // Local endpoints default to localhost
        }
        let key = getApiKey(for: provider)
        return !key.isEmpty
    }

    // MARK: - OpenRouter Dynamic Model Sync

    public func refreshOpenRouterModels() async {
        await MainActor.run {
            self.isSyncingOpenRouter = true
            self.openRouterSyncError = nil
        }

        guard let url = URL(string: "https://openrouter.ai/api/v1/models") else { return }
        var request = URLRequest(url: url)
        request.timeoutInterval = 10.0

        let apiKey = getApiKey(for: .openrouter)
        if !apiKey.isEmpty {
            request.setValue("Bearer \(apiKey)", forHTTPHeaderField: "Authorization")
        }

        do {
            let (data, response) = try await URLSession.shared.data(for: request)
            guard let http = response as? HTTPURLResponse, http.statusCode == 200 else {
                throw NSError(domain: "OpenRouterSync", code: 1, userInfo: [NSLocalizedDescriptionKey: "HTTP \((response as? HTTPURLResponse)?.statusCode ?? 0) response"])
            }

            let json = try JSONSerialization.jsonObject(with: data) as? [String: Any]
            guard let dataList = json?["data"] as? [[String: Any]] else {
                throw NSError(domain: "OpenRouterSync", code: 2, userInfo: [NSLocalizedDescriptionKey: "Invalid OpenRouter response format"])
            }

            var parsed: [LumiModel] = []
            for item in dataList {
                guard let id = item["id"] as? String,
                      let name = item["name"] as? String else { continue }

                let contextLength = item["context_length"] as? Int ?? 128_000
                let description = item["description"] as? String ?? "OpenRouter hosted model"

                let pricingObj = item["pricing"] as? [String: Any]
                let promptPrice = Double(pricingObj?["prompt"] as? String ?? "0") ?? 0.0
                let completionPrice = Double(pricingObj?["completion"] as? String ?? "0") ?? 0.0
                let pricing = ModelPricing(
                    inputPricePerMillion: promptPrice * 1_000_000.0,
                    outputPricePerMillion: completionPrice * 1_000_000.0
                )

                let archObj = item["architecture"] as? [String: Any]
                let modalities = archObj?["modality"] as? String ?? ""
                let supportsVision = modalities.contains("image")

                let isReasoning = id.contains("r1") || id.contains("o1") || id.contains("o3") || id.contains("thinking") || description.localizedCaseInsensitiveContains("reasoning")

                let category: ModelCategory
                if pricing.isFree {
                    category = .fastFree
                } else if isReasoning {
                    category = .reasoning
                } else if id.contains("coder") || id.contains("code") {
                    category = .coding
                } else {
                    category = .recommended
                }

                let model = LumiModel(
                    id: id,
                    name: name,
                    provider: .openrouter,
                    contextWindowTokens: contextLength,
                    maxOutputTokens: min(contextLength, 16_384),
                    supportsVision: supportsVision,
                    supportsReasoning: isReasoning,
                    pricing: pricing,
                    thinkingConfig: ThinkingConfig(supportsThinking: isReasoning, maxBudgetTokens: 32_000, defaultBudgetTokens: 8_000),
                    category: category,
                    description: description,
                    isCustomOrDynamic: true
                )
                parsed.append(model)
            }

            let finalModels = parsed
            await MainActor.run {
                self.dynamicOpenRouterModels = finalModels
                self.isSyncingOpenRouter = false
                self.openRouterLastSync = Date()
                self.saveOpenRouterCache(models: finalModels)
            }
        } catch {
            await MainActor.run {
                self.isSyncingOpenRouter = false
                self.openRouterSyncError = error.localizedDescription
            }
        }
    }

    private func saveOpenRouterCache(models: [LumiModel]) {
        guard let supportDir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first else { return }
        let appDir = supportDir.appendingPathComponent("LumiDesktop", isDirectory: true)
        try? FileManager.default.createDirectory(at: appDir, withIntermediateDirectories: true)
        let cacheFile = appDir.appendingPathComponent(cacheFileName)

        if let encoded = try? JSONEncoder().encode(models) {
            try? encoded.write(to: cacheFile, options: .atomic)
        }
    }

    private func loadCachedOpenRouterModels() {
        guard let supportDir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first else { return }
        let cacheFile = supportDir.appendingPathComponent("LumiDesktop/\(cacheFileName)")
        guard let data = try? Data(contentsOf: cacheFile),
              let cached = try? JSONDecoder().decode([LumiModel].self, from: data) else { return }
        self.dynamicOpenRouterModels = cached
    }
}
