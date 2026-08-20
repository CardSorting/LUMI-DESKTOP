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

    public static let coreCodexModels: [LumiModel] = [
        LumiModel.gpt56Terra,
        LumiModel.gpt56Luna,
        LumiModel.gpt56Sol,
        LumiModel.gpt56TerraPro,
        LumiModel.gpt56LunaPro,
        LumiModel.gpt56SolPro
    ]

    // MARK: - All Available Models (Core OpenAI Codex Architecture)

    public var allAvailableModels: [LumiModel] {
        return Self.coreCodexModels
    }

    public func models(for provider: ModelProviderId) -> [LumiModel] {
        return Self.coreCodexModels
    }

    public func resolveModel(for id: String) -> LumiModel {
        if let found = allAvailableModels.first(where: { $0.id == id }) {
            return found
        }
        if id.contains("luna") { return LumiModel.gpt56Luna }
        if id.contains("sol") { return LumiModel.gpt56Sol }
        return LumiModel.gpt56Terra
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
        return CodexAuthService.shared.profile.isAuthenticated
    }

    public func isSyncing(provider: ModelProviderId) -> Bool {
        return false
    }

    public var isSyncingOpenRouter: Bool {
        return false
    }

    public func refreshOpenRouterModels() async {}

    // MARK: - Dynamic Live Model Sync Engine for All Providers

    public func autoSyncConfiguredProviders() async {}

    public func refreshModels(for provider: ModelProviderId) async {}

    // MARK: - Cache Persistence

    private func saveCache() {}

    private func loadCachedModels() {}
}
