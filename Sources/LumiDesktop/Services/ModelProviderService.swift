import Foundation
import SwiftUI
import Combine

/// Centralized service managing LLM Providers, API Keys, Dynamic Live Model Syncing across ALL providers,
/// Star Favorites, and Active Model Assignments.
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

    /// Dynamic models fetched from live provider APIs, mapped by provider rawValue
    @Published public var dynamicModelsByProvider: [String: [LumiModel]] = [:]
    @Published public var syncingProviders: Set<String> = []
    @Published public var providerSyncErrors: [String: String] = [:]
    @Published public var providerLastSync: [String: Date] = [:]

    @Published public var thinkingBudgetTokens: Int {
        didSet { UserDefaults.standard.set(thinkingBudgetTokens, forKey: "lumi_thinking_budget") }
    }
    @Published public var reasoningEffort: String {
        didSet { UserDefaults.standard.set(reasoningEffort, forKey: "lumi_reasoning_effort") }
    }

    private let cacheFileName = "all_provider_models_cache.json"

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

        loadCachedModels()

        // Background sync configured / active providers
        Task {
            await self.autoSyncConfiguredProviders()
        }
    }

    // MARK: - All Available Models (Predefined + Dynamic Live Synced)

    public var allAvailableModels: [LumiModel] {
        var map: [String: LumiModel] = [:]
        // 1. Seed predefined models keyed by Provider + Model ID
        for m in LumiModel.allPredefined {
            let key = "\(m.provider.rawValue)::\(m.id)"
            map[key] = m
        }
        // 2. Overlay live dynamic models from all synced providers keyed by Provider + Model ID
        for (_, models) in dynamicModelsByProvider {
            for m in models {
                let key = "\(m.provider.rawValue)::\(m.id)"
                map[key] = m
            }
        }
        return Array(map.values).sorted { $0.name.localizedCaseInsensitiveCompare($1.name) == .orderedAscending }
    }

    public func models(for provider: ModelProviderId) -> [LumiModel] {
        allAvailableModels.filter { $0.provider == provider }
    }

    public func resolveModel(for id: String) -> LumiModel {
        if let found = allAvailableModels.first(where: { $0.id == id }) {
            return found
        }
        return LumiModel(
            id: id,
            name: id.components(separatedBy: "/").last ?? id,
            provider: id.contains("/") ? .openrouter : .codex,
            contextWindowTokens: 128_000,
            maxOutputTokens: 8_192,
            description: "Custom model (\(id))",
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
        Task {
            await self.refreshModels(for: provider)
        }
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
        Task {
            await self.refreshModels(for: provider)
        }
    }

    public func isProviderConfigured(_ provider: ModelProviderId) -> Bool {
        if provider == .codex {
            return CodexAuthService.shared.profile.isAuthenticated
        }
        if provider == .ollama || provider == .lmstudio {
            return true
        }
        let key = getApiKey(for: provider)
        return !key.isEmpty
    }

    public func isSyncing(provider: ModelProviderId) -> Bool {
        syncingProviders.contains(provider.rawValue)
    }

    public var isSyncingOpenRouter: Bool {
        isSyncing(provider: .openrouter)
    }

    public func refreshOpenRouterModels() async {
        await refreshModels(for: .openrouter)
    }

    // MARK: - Dynamic Live Model Sync Engine for All Providers

    public func autoSyncConfiguredProviders() async {
        for p in ModelProviderId.allCases {
            if isProviderConfigured(p) || p == .openrouter || p == .ollama || p == .lmstudio || p == .nousResearch {
                await refreshModels(for: p)
            }
        }
    }

    public func refreshModels(for provider: ModelProviderId) async {
        let pKey = provider.rawValue
        self.syncingProviders.insert(pKey)
        self.providerSyncErrors[pKey] = nil

        do {
            let fetched: [LumiModel]
            switch provider {
            case .openrouter:
                fetched = try await fetchOpenRouterModels()
            case .nousResearch:
                fetched = try await fetchNousResearchModels()
            case .anthropic:
                fetched = try await fetchAnthropicModels()
            case .gemini:
                fetched = try await fetchGeminiModels()
            case .ollama:
                fetched = try await fetchOllamaModels()
            case .lmstudio:
                fetched = try await fetchOpenAiCompatibleModels(provider: .lmstudio, endpointPath: "/v1/models")
            case .clinePass:
                fetched = try await fetchClinePassModels()
            case .groq, .cerebras, .deepseek, .xai, .qwen, .zai, .cloudflare, .codex:
                fetched = try await fetchOpenAiCompatibleModels(provider: provider, endpointPath: "/models")
            }

            if !fetched.isEmpty {
                self.dynamicModelsByProvider[pKey] = fetched
                self.providerLastSync[pKey] = Date()
                self.saveCache()
            }
        } catch {
            self.providerSyncErrors[pKey] = error.localizedDescription
        }

        self.syncingProviders.remove(pKey)
    }

    // MARK: - Provider-Specific Fetch Implementations

    private func fetchOpenRouterModels() async throws -> [LumiModel] {
        guard let url = URL(string: "https://openrouter.ai/api/v1/models") else { return [] }
        var req = URLRequest(url: url)
        req.timeoutInterval = 10.0
        let key = getApiKey(for: .openrouter)
        if !key.isEmpty {
            req.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        }

        let (data, response) = try await URLSession.shared.data(for: req)
        guard let http = response as? HTTPURLResponse, http.statusCode == 200 else {
            throw NSError(domain: "Sync", code: 1, userInfo: [NSLocalizedDescriptionKey: "OpenRouter HTTP \((response as? HTTPURLResponse)?.statusCode ?? 0)"])
        }

        let json = try JSONSerialization.jsonObject(with: data) as? [String: Any]
        guard let dataList = json?["data"] as? [[String: Any]] else { return [] }

        var list: [LumiModel] = []
        for item in dataList {
            guard let id = item["id"] as? String,
                  let name = item["name"] as? String else { continue }
            let contextLength = item["context_length"] as? Int ?? 128_000
            let desc = item["description"] as? String ?? "OpenRouter model"

            let pricingObj = item["pricing"] as? [String: Any]
            let promptPrice = Double(pricingObj?["prompt"] as? String ?? "0") ?? 0.0
            let completionPrice = Double(pricingObj?["completion"] as? String ?? "0") ?? 0.0
            let pricing = ModelPricing(
                inputPricePerMillion: promptPrice * 1_000_000.0,
                outputPricePerMillion: completionPrice * 1_000_000.0
            )

            let isReasoning = id.contains("r1") || id.contains("o1") || id.contains("o3") || id.contains("thinking")
            let category: ModelCategory = pricing.isFree ? .fastFree : (isReasoning ? .reasoning : (id.contains("code") ? .coding : .recommended))

            list.append(LumiModel(
                id: id,
                name: name,
                provider: .openrouter,
                contextWindowTokens: contextLength,
                maxOutputTokens: min(contextLength, 32_000),
                supportsVision: true,
                supportsReasoning: isReasoning,
                pricing: pricing,
                thinkingConfig: ThinkingConfig(supportsThinking: isReasoning),
                category: category,
                description: desc,
                isCustomOrDynamic: true
            ))
        }
        return list
    }

    private func fetchNousResearchModels() async throws -> [LumiModel] {
        guard let url = URL(string: "https://inference-api.nousresearch.com/v1/models") else { return [] }
        var req = URLRequest(url: url)
        req.timeoutInterval = 10.0
        let key = getApiKey(for: .nousResearch)
        if !key.isEmpty {
            req.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        }

        let (data, response) = try await URLSession.shared.data(for: req)
        guard let http = response as? HTTPURLResponse, http.statusCode == 200 else {
            throw NSError(domain: "Sync", code: 1, userInfo: [NSLocalizedDescriptionKey: "Nous Research HTTP \((response as? HTTPURLResponse)?.statusCode ?? 0)"])
        }

        let json = try JSONSerialization.jsonObject(with: data) as? [String: Any]
        guard let dataList = json?["data"] as? [[String: Any]] else { return [] }

        var list: [LumiModel] = []
        for item in dataList {
            guard let id = item["id"] as? String else { continue }
            let name = item["name"] as? String ?? id
            let contextLength = item["context_length"] as? Int ?? 128_000
            let desc = item["description"] as? String ?? "Nous Research model \(id)"

            let pricingObj = item["pricing"] as? [String: Any]
            let promptPrice = Double(pricingObj?["prompt"] as? String ?? "0") ?? 0.0
            let completionPrice = Double(pricingObj?["completion"] as? String ?? "0") ?? 0.0
            let pricing = ModelPricing(
                inputPricePerMillion: promptPrice * 1_000_000.0,
                outputPricePerMillion: completionPrice * 1_000_000.0
            )

            let arch = item["architecture"] as? [String: Any]
            let inputModalities = arch?["input_modalities"] as? [String] ?? []
            let supportsVision = inputModalities.contains("image") || id.lowercased().contains("vision") || id.lowercased().contains("4o")

            let isReasoning = (item["reasoning"] as? Bool == true) || id.contains("r1") || id.contains("o1") || id.contains("o3") || id.contains("thinking") || id.contains("reason")
            let category: ModelCategory = pricing.isFree ? .fastFree : (isReasoning ? .reasoning : (id.contains("code") ? .coding : .recommended))

            list.append(LumiModel(
                id: id,
                name: name,
                provider: .nousResearch,
                contextWindowTokens: contextLength,
                maxOutputTokens: min(contextLength, 32_000),
                supportsVision: supportsVision,
                supportsReasoning: isReasoning,
                pricing: pricing,
                thinkingConfig: ThinkingConfig(supportsThinking: isReasoning),
                category: category,
                description: desc,
                isCustomOrDynamic: true
            ))
        }
        return list
    }

    private func fetchClinePassModels() async throws -> [LumiModel] {
        let key = getApiKey(for: .clinePass)
        if !key.isEmpty {
            if let fetched = try? await fetchOpenAiCompatibleModels(provider: .clinePass, endpointPath: "/models"), !fetched.isEmpty {
                return fetched
            }
        }
        return LumiModel.allPredefined.filter { $0.provider == .clinePass }
    }

    private func fetchAnthropicModels() async throws -> [LumiModel] {
        let key = getApiKey(for: .anthropic)
        guard !key.isEmpty else { return [] }
        guard let url = URL(string: "https://api.anthropic.com/v1/models") else { return [] }
        var req = URLRequest(url: url)
        req.timeoutInterval = 10.0
        req.setValue(key, forHTTPHeaderField: "x-api-key")
        req.setValue("2023-06-01", forHTTPHeaderField: "anthropic-version")

        let (data, response) = try await URLSession.shared.data(for: req)
        guard let http = response as? HTTPURLResponse, http.statusCode == 200 else {
            throw NSError(domain: "Sync", code: 1, userInfo: [NSLocalizedDescriptionKey: "Anthropic HTTP \((response as? HTTPURLResponse)?.statusCode ?? 0)"])
        }

        let json = try JSONSerialization.jsonObject(with: data) as? [String: Any]
        guard let dataList = json?["data"] as? [[String: Any]] else { return [] }

        var list: [LumiModel] = []
        for item in dataList {
            guard let id = item["id"] as? String else { continue }
            let displayName = item["display_name"] as? String ?? id
            let isSonnet37 = id.contains("claude-3-7-sonnet")
            let isReasoning = isSonnet37 || id.contains("thinking")
            let ctx = 200_000
            let maxOut = isSonnet37 ? 64_000 : 8_192

            list.append(LumiModel(
                id: id,
                name: displayName,
                provider: .anthropic,
                contextWindowTokens: ctx,
                maxOutputTokens: maxOut,
                supportsVision: true,
                supportsReasoning: isReasoning,
                pricing: ModelPricing(inputPricePerMillion: 3.00, outputPricePerMillion: 15.00),
                thinkingConfig: ThinkingConfig(supportsThinking: isReasoning, maxBudgetTokens: 32_000),
                category: isReasoning ? .reasoning : .coding,
                description: "Anthropic Claude model from API.",
                isCustomOrDynamic: true
            ))
        }
        return list
    }

    private func fetchGeminiModels() async throws -> [LumiModel] {
        let key = getApiKey(for: .gemini)
        guard !key.isEmpty else { return [] }
        guard let url = URL(string: "https://generativelanguage.googleapis.com/v1beta/models?key=\(key)") else { return [] }
        var req = URLRequest(url: url)
        req.timeoutInterval = 10.0

        let (data, response) = try await URLSession.shared.data(for: req)
        guard let http = response as? HTTPURLResponse, http.statusCode == 200 else {
            throw NSError(domain: "Sync", code: 1, userInfo: [NSLocalizedDescriptionKey: "Gemini HTTP \((response as? HTTPURLResponse)?.statusCode ?? 0)"])
        }

        let json = try JSONSerialization.jsonObject(with: data) as? [String: Any]
        guard let models = json?["models"] as? [[String: Any]] else { return [] }

        var list: [LumiModel] = []
        for item in models {
            guard let rawName = item["name"] as? String else { continue }
            let cleanId = rawName.replacingOccurrences(of: "models/", with: "")
            // Only include generative models
            let methods = item["supportedGenerationMethods"] as? [String] ?? []
            if !methods.contains("generateContent") { continue }

            let displayName = item["displayName"] as? String ?? cleanId
            let inputLimit = item["inputTokenLimit"] as? Int ?? 1_000_000
            let outputLimit = item["outputTokenLimit"] as? Int ?? 8_192
            let desc = item["description"] as? String ?? "Google Gemini model"
            let isReasoning = cleanId.contains("thinking") || cleanId.contains("2.5")

            list.append(LumiModel(
                id: cleanId,
                name: displayName,
                provider: .gemini,
                contextWindowTokens: inputLimit,
                maxOutputTokens: outputLimit,
                supportsVision: true,
                supportsReasoning: isReasoning,
                pricing: ModelPricing(inputPricePerMillion: 1.25, outputPricePerMillion: 5.00),
                thinkingConfig: ThinkingConfig(supportsThinking: isReasoning),
                category: isReasoning ? .reasoning : .frontier,
                description: desc,
                isCustomOrDynamic: true
            ))
        }
        return list
    }

    private func fetchOllamaModels() async throws -> [LumiModel] {
        let base = getBaseUrl(for: .ollama)
        guard let url = URL(string: "\(base)/api/tags") else { return [] }
        var req = URLRequest(url: url)
        req.timeoutInterval = 4.0

        let (data, response) = try await URLSession.shared.data(for: req)
        guard let http = response as? HTTPURLResponse, http.statusCode == 200 else { return [] }

        let json = try JSONSerialization.jsonObject(with: data) as? [String: Any]
        guard let models = json?["models"] as? [[String: Any]] else { return [] }

        var list: [LumiModel] = []
        for item in models {
            guard let name = item["name"] as? String else { continue }
            let id = "ollama/\(name)"
            let isReasoning = name.contains("r1") || name.contains("thinking")

            list.append(LumiModel(
                id: id,
                name: "Ollama: \(name)",
                provider: .ollama,
                contextWindowTokens: 64_000,
                maxOutputTokens: 8_192,
                supportsVision: name.contains("vision") || name.contains("llava"),
                supportsReasoning: isReasoning,
                pricing: ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
                thinkingConfig: ThinkingConfig(supportsThinking: isReasoning),
                category: .local,
                description: "Local private Ollama model running on your Mac.",
                isCustomOrDynamic: true
            ))
        }
        return list
    }

    private func fetchOpenAiCompatibleModels(provider: ModelProviderId, endpointPath: String) async throws -> [LumiModel] {
        var base = getBaseUrl(for: provider)
        if base.hasSuffix("/") { base = String(base.dropLast()) }

        let fullUrlString: String
        if base.contains("/models") {
            fullUrlString = base
        } else if endpointPath.hasPrefix("/") {
            fullUrlString = "\(base)\(endpointPath)"
        } else {
            fullUrlString = "\(base)/\(endpointPath)"
        }

        guard let url = URL(string: fullUrlString) else { return [] }
        var req = URLRequest(url: url)
        req.timeoutInterval = 8.0

        let key = getApiKey(for: provider)
        if !key.isEmpty {
            req.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        }

        let (data, response) = try await URLSession.shared.data(for: req)
        guard let http = response as? HTTPURLResponse, http.statusCode == 200 else {
            throw NSError(domain: "Sync", code: 1, userInfo: [NSLocalizedDescriptionKey: "\(provider.displayName) HTTP \((response as? HTTPURLResponse)?.statusCode ?? 0)"])
        }

        let json = try JSONSerialization.jsonObject(with: data) as? [String: Any]
        let dataList = (json?["data"] as? [[String: Any]]) ?? (json?["models"] as? [[String: Any]]) ?? []

        var list: [LumiModel] = []
        for item in dataList {
            guard let id = item["id"] as? String else { continue }
            if let predefined = LumiModel.allPredefined.first(where: { $0.id == id || $0.id.hasSuffix("/\(id)") || id.hasSuffix("/\($0.id)") }) {
                list.append(predefined)
                continue
            }

            let isReasoning = id.contains("r1") || id.contains("reasoner") || id.contains("o1") || id.contains("o3") || id.contains("thinking")
            let isCode = id.contains("code") || id.contains("coder")

            list.append(LumiModel(
                id: id,
                name: "\(id)",
                provider: provider,
                contextWindowTokens: 128_000,
                maxOutputTokens: 8_192,
                supportsVision: id.contains("vision") || id.contains("4o") || id.contains("image"),
                supportsReasoning: isReasoning,
                pricing: ModelPricing(inputPricePerMillion: 0.50, outputPricePerMillion: 1.50),
                thinkingConfig: ThinkingConfig(supportsThinking: isReasoning),
                category: provider == .lmstudio ? .local : (isReasoning ? .reasoning : (isCode ? .coding : .recommended)),
                description: "Live model from \(provider.displayName) endpoint (\(id)).",
                isCustomOrDynamic: true
            ))
        }
        return list
    }

    // MARK: - Cache Persistence

    private func saveCache() {
        guard let supportDir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first else { return }
        let appDir = supportDir.appendingPathComponent("LumiDesktop", isDirectory: true)
        try? FileManager.default.createDirectory(at: appDir, withIntermediateDirectories: true)
        let cacheFile = appDir.appendingPathComponent(cacheFileName)

        if let encoded = try? JSONEncoder().encode(dynamicModelsByProvider) {
            try? encoded.write(to: cacheFile, options: .atomic)
        }
    }

    private func loadCachedModels() {
        guard let supportDir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first else { return }
        let cacheFile = supportDir.appendingPathComponent("LumiDesktop/\(cacheFileName)")
        guard let data = try? Data(contentsOf: cacheFile),
              let cached = try? JSONDecoder().decode([String: [LumiModel]].self, from: data) else { return }
        self.dynamicModelsByProvider = cached
    }
}
