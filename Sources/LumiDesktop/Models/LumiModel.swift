import Foundation
import SwiftUI

/// Supported LLM API Providers in the LUMI Ecosystem.
public enum ModelProviderId: String, CaseIterable, Identifiable, Codable, Sendable {
    case codex = "openai-codex"
    case openrouter = "openrouter"
    case anthropic = "anthropic"
    case gemini = "gemini"
    case deepseek = "deepseek"
    case xai = "xai"
    case groq = "groq"
    case cerebras = "cerebras"
    case ollama = "ollama"
    case lmstudio = "lmstudio"
    case nousResearch = "nousResearch"

    public var id: String { rawValue }

    public var displayName: String {
        switch self {
        case .codex: return "OpenAI Codex"
        case .openrouter: return "OpenRouter (300+ Models)"
        case .anthropic: return "Anthropic Claude"
        case .gemini: return "Google Gemini"
        case .deepseek: return "DeepSeek AI"
        case .xai: return "xAI Grok"
        case .groq: return "Groq LPU (Ultra-Fast)"
        case .cerebras: return "Cerebras (2000 tok/s)"
        case .ollama: return "Local Ollama"
        case .lmstudio: return "Local LM Studio"
        case .nousResearch: return "Nous Research"
        }
    }

    public var iconSystemName: String {
        switch self {
        case .codex: return "bolt.fill"
        case .openrouter: return "network"
        case .anthropic: return "brain.head.profile"
        case .gemini: return "sparkles"
        case .deepseek: return "cpu.fill"
        case .xai: return "chevron.forward.circle.fill"
        case .groq: return "gauge.with.needle.fill"
        case .cerebras: return "flame.fill"
        case .ollama: return "macmini.fill"
        case .lmstudio: return "server.rack"
        case .nousResearch: return "atom"
        }
    }

    public var brandColorHex: String {
        switch self {
        case .codex: return "#10A37F"
        case .openrouter: return "#6366F1"
        case .anthropic: return "#D97706"
        case .gemini: return "#3B82F6"
        case .deepseek: return "#0EA5E9"
        case .xai: return "#EC4899"
        case .groq: return "#F97316"
        case .cerebras: return "#EF4444"
        case .ollama: return "#14B8A6"
        case .lmstudio: return "#8B5CF6"
        case .nousResearch: return "#A855F7"
        }
    }

    public var envVarName: String {
        switch self {
        case .codex: return "CODEX_API_KEY"
        case .openrouter: return "OPENROUTER_API_KEY"
        case .anthropic: return "ANTHROPIC_API_KEY"
        case .gemini: return "GEMINI_API_KEY"
        case .deepseek: return "DEEPSEEK_API_KEY"
        case .xai: return "XAI_API_KEY"
        case .groq: return "GROQ_API_KEY"
        case .cerebras: return "CEREBRAS_API_KEY"
        case .ollama: return "OLLAMA_BASE_URL"
        case .lmstudio: return "LMSTUDIO_BASE_URL"
        case .nousResearch: return "NOUS_API_KEY"
        }
    }

    public var defaultBaseUrl: String {
        switch self {
        case .codex: return "https://api.openai.com/v1"
        case .openrouter: return "https://openrouter.ai/api/v1"
        case .anthropic: return "https://api.anthropic.com/v1"
        case .gemini: return "https://generativelanguage.googleapis.com/v1beta"
        case .deepseek: return "https://api.deepseek.com/v1"
        case .xai: return "https://api.x.ai/v1"
        case .groq: return "https://api.groq.com/openai/v1"
        case .cerebras: return "https://api.cerebras.ai/v1"
        case .ollama: return "http://localhost:11434"
        case .lmstudio: return "http://localhost:1234/v1"
        case .nousResearch: return "https://api.nousresearch.com/v1"
        }
    }
}

/// Token pricing information per 1 Million tokens.
public struct ModelPricing: Hashable, Codable, Sendable {
    public let inputPricePerMillion: Double
    public let outputPricePerMillion: Double
    public let cacheReadPrice: Double?
    public let cacheWritePrice: Double?

    public init(
        inputPricePerMillion: Double,
        outputPricePerMillion: Double,
        cacheReadPrice: Double? = nil,
        cacheWritePrice: Double? = nil
    ) {
        self.inputPricePerMillion = inputPricePerMillion
        self.outputPricePerMillion = outputPricePerMillion
        self.cacheReadPrice = cacheReadPrice
        self.cacheWritePrice = cacheWritePrice
    }

    public var isFree: Bool {
        inputPricePerMillion == 0.0 && outputPricePerMillion == 0.0
    }

    public var formattedSummary: String {
        if isFree { return "Free" }
        return "$\(String(format: "%.2f", inputPricePerMillion)) / $\(String(format: "%.2f", outputPricePerMillion)) per 1M"
    }
}

/// Configurable thinking / reasoning token budget.
public struct ThinkingConfig: Hashable, Codable, Sendable {
    public let supportsThinking: Bool
    public let maxBudgetTokens: Int
    public let defaultBudgetTokens: Int

    public init(supportsThinking: Bool = false, maxBudgetTokens: Int = 32_000, defaultBudgetTokens: Int = 8_000) {
        self.supportsThinking = supportsThinking
        self.maxBudgetTokens = maxBudgetTokens
        self.defaultBudgetTokens = defaultBudgetTokens
    }
}

/// Category filtering for model discovery.
public enum ModelCategory: String, CaseIterable, Identifiable, Codable, Sendable {
    case all = "All"
    case favorites = "Favorites"
    case recommended = "Recommended"
    case reasoning = "Reasoning / Thinking"
    case coding = "Coding & Agents"
    case fastFree = "Fast & Free"
    case frontier = "Frontier"
    case local = "Local LLMs"

    public var id: String { rawValue }

    public var iconSystemName: String {
        switch self {
        case .all: return "globe"
        case .favorites: return "star.fill"
        case .recommended: return "sparkle"
        case .reasoning: return "brain"
        case .coding: return "curlybraces"
        case .fastFree: return "bolt.badge.clock.fill"
        case .frontier: return "flame.fill"
        case .local: return "macmini.fill"
        }
    }
}

/// Represents a fully configured AI model in LUMI Desktop.
public struct LumiModel: Identifiable, Hashable, Codable, Sendable {
    public let id: String
    public let name: String
    public let provider: ModelProviderId
    public let contextWindowTokens: Int
    public let maxOutputTokens: Int
    public let supportsVision: Bool
    public let supportsReasoning: Bool
    public let supportsPromptCache: Bool
    public let pricing: ModelPricing
    public let thinkingConfig: ThinkingConfig
    public let category: ModelCategory
    public let description: String
    public let isCustomOrDynamic: Bool

    public init(
        id: String,
        name: String,
        provider: ModelProviderId,
        contextWindowTokens: Int,
        maxOutputTokens: Int,
        supportsVision: Bool = true,
        supportsReasoning: Bool = false,
        supportsPromptCache: Bool = false,
        pricing: ModelPricing = ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
        thinkingConfig: ThinkingConfig = ThinkingConfig(),
        category: ModelCategory = .recommended,
        description: String,
        isCustomOrDynamic: Bool = false
    ) {
        self.id = id
        self.name = name
        self.provider = provider
        self.contextWindowTokens = contextWindowTokens
        self.maxOutputTokens = maxOutputTokens
        self.supportsVision = supportsVision
        self.supportsReasoning = supportsReasoning
        self.supportsPromptCache = supportsPromptCache
        self.pricing = pricing
        self.thinkingConfig = thinkingConfig
        self.category = category
        self.description = description
        self.isCustomOrDynamic = isCustomOrDynamic
    }

    public var contextFormatted: String {
        if contextWindowTokens >= 1_000_000 {
            let m = Double(contextWindowTokens) / 1_000_000.0
            return String(format: "%.1fM ctx", m).replacingOccurrences(of: ".0M", with: "M")
        } else {
            let k = contextWindowTokens / 1000
            return "\(k)k ctx"
        }
    }

    // MARK: - Curated Predefined Models

    public static let gpt56Terra = LumiModel(
        id: "gpt-5.6-terra",
        name: "GPT-5.6 Terra",
        provider: .codex,
        contextWindowTokens: 900_000,
        maxOutputTokens: 16_384,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 2.50, outputPricePerMillion: 10.00, cacheReadPrice: 1.25),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000, defaultBudgetTokens: 8_000),
        category: .recommended,
        description: "OpenAI Codex OAuth Flagship Reasoning Engine with deep agentic planning."
    )

    public static let gpt56Luna = LumiModel(
        id: "gpt-5.6-luna",
        name: "GPT-5.6 Luna",
        provider: .codex,
        contextWindowTokens: 900_000,
        maxOutputTokens: 8_192,
        supportsVision: true,
        supportsReasoning: false,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 1.25, outputPricePerMillion: 5.00, cacheReadPrice: 0.62),
        category: .fastFree,
        description: "Codex OAuth Ultra High-Velocity Low Latency Engine."
    )

    public static let claude37Sonnet = LumiModel(
        id: "anthropic/claude-3-7-sonnet",
        name: "Claude 3.7 Sonnet (Thinking)",
        provider: .anthropic,
        contextWindowTokens: 200_000,
        maxOutputTokens: 64_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 3.00, outputPricePerMillion: 15.00, cacheReadPrice: 0.30, cacheWritePrice: 3.75),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000, defaultBudgetTokens: 16_000),
        category: .reasoning,
        description: "Anthropic frontier hybrid reasoning & coding engine with dynamic thinking budget."
    )

    public static let claude35Sonnet = LumiModel(
        id: "anthropic/claude-3-5-sonnet",
        name: "Claude 3.5 Sonnet",
        provider: .anthropic,
        contextWindowTokens: 200_000,
        maxOutputTokens: 8_192,
        supportsVision: true,
        supportsReasoning: false,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 3.00, outputPricePerMillion: 15.00, cacheReadPrice: 0.30, cacheWritePrice: 3.75),
        category: .coding,
        description: "Top-tier agentic coding, refactoring, and multi-file editing precision."
    )

    public static let deepseekR1 = LumiModel(
        id: "deepseek/deepseek-r1",
        name: "DeepSeek R1 (671B)",
        provider: .deepseek,
        contextWindowTokens: 128_000,
        maxOutputTokens: 16_384,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.55, outputPricePerMillion: 2.19, cacheReadPrice: 0.14),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000, defaultBudgetTokens: 12_000),
        category: .reasoning,
        description: "DeepSeek 671B full open reasoning model with transparent chain-of-thought."
    )

    public static let deepseekChat = LumiModel(
        id: "deepseek/deepseek-chat",
        name: "DeepSeek V3",
        provider: .deepseek,
        contextWindowTokens: 128_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.27, outputPricePerMillion: 1.10, cacheReadPrice: 0.07),
        category: .fastFree,
        description: "Ultra-low cost high intelligence general & coding workhorse."
    )

    public static let gemini25Pro = LumiModel(
        id: "google/gemini-2.5-pro",
        name: "Gemini 2.5 Pro",
        provider: .gemini,
        contextWindowTokens: 2_000_000,
        maxOutputTokens: 16_384,
        supportsVision: true,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 1.25, outputPricePerMillion: 5.00),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000, defaultBudgetTokens: 8_000),
        category: .frontier,
        description: "Google 2M ultra-massive context window multimodal frontier model."
    )

    public static let gemini20FlashThinking = LumiModel(
        id: "google/gemini-2.0-flash-thinking-exp",
        name: "Gemini 2.0 Flash Thinking",
        provider: .gemini,
        contextWindowTokens: 1_000_000,
        maxOutputTokens: 8_192,
        supportsVision: true,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.0, outputPricePerMillion: 0.0),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 16_000, defaultBudgetTokens: 4_000),
        category: .fastFree,
        description: "Fast reasoning model with high speed and zero inference cost on preview."
    )

    public static let grok2 = LumiModel(
        id: "xai/grok-2",
        name: "Grok 2",
        provider: .xai,
        contextWindowTokens: 128_000,
        maxOutputTokens: 8_192,
        supportsVision: true,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 2.00, outputPricePerMillion: 10.00),
        category: .coding,
        description: "xAI high-reasoning frontier model with real-time world perception."
    )

    public static let llama33Groq = LumiModel(
        id: "groq/llama-3.3-70b-versatile",
        name: "Llama 3.3 70B (Groq LPU)",
        provider: .groq,
        contextWindowTokens: 128_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.59, outputPricePerMillion: 0.79),
        category: .fastFree,
        description: "Blazing fast 400+ tokens per second inference powered by Groq LPUs."
    )

    public static let qwen25Coder = LumiModel(
        id: "qwen/qwen-2.5-coder-32b-instruct",
        name: "Qwen 2.5 Coder 32B",
        provider: .openrouter,
        contextWindowTokens: 128_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.18, outputPricePerMillion: 0.36),
        category: .coding,
        description: "Alibaba specialized software engineering and polyglot coding model."
    )

    public static let ollamaDeepSeekR1 = LumiModel(
        id: "ollama/deepseek-r1:8b",
        name: "Ollama: DeepSeek R1 8B",
        provider: .ollama,
        contextWindowTokens: 64_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.0, outputPricePerMillion: 0.0),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 16_000, defaultBudgetTokens: 4_000),
        category: .local,
        description: "100% private local reasoning running directly on your Mac Apple Silicon via Ollama."
    )

    public static let nousHermes405B = LumiModel(
        id: "nous/hermes-3-llama-3.1-405b",
        name: "Hermes 3 (405B)",
        provider: .nousResearch,
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 1.50, outputPricePerMillion: 3.50),
        category: .frontier,
        description: "Nous Research Flagship 405B Frontier Open-Weights Model."
    )

    public static let allPredefined: [LumiModel] = [
        gpt56Terra,
        gpt56Luna,
        claude37Sonnet,
        claude35Sonnet,
        deepseekR1,
        deepseekChat,
        gemini25Pro,
        gemini20FlashThinking,
        grok2,
        llama33Groq,
        qwen25Coder,
        ollamaDeepSeekR1,
        nousHermes405B
    ]

    public static let defaultModel = gpt56Terra
}
