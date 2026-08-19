import Foundation
import SwiftUI

/// Supported LLM API Providers in the LUMI Ecosystem mirroring codemarie-new.
public enum ModelProviderId: String, CaseIterable, Identifiable, Codable, Sendable {
    case openrouter = "openrouter"
    case codex = "openai-codex"
    case anthropic = "anthropic"
    case gemini = "gemini"
    case deepseek = "deepseek"
    case groq = "groq"
    case cerebras = "cerebras"
    case xai = "xai-oauth"
    case qwen = "qwen-token-plan"
    case zai = "zai"
    case nousResearch = "nousResearch"
    case clinePass = "cline-pass"
    case cloudflare = "cloudflare"
    case ollama = "ollama"
    case lmstudio = "lmstudio"

    public var id: String { rawValue }

    public var displayName: String {
        switch self {
        case .openrouter: return "OpenRouter"
        case .codex: return "ChatGPT / OpenAI Codex"
        case .anthropic: return "Anthropic Claude"
        case .gemini: return "Google Gemini"
        case .deepseek: return "DeepSeek AI"
        case .groq: return "Groq LPU (Ultra-Fast)"
        case .cerebras: return "Cerebras (2000 tok/s)"
        case .xai: return "Grok / xAI"
        case .qwen: return "Qwen / DashScope"
        case .zai: return "Z AI / GLM"
        case .nousResearch: return "Nous Research"
        case .clinePass: return "ClinePass"
        case .cloudflare: return "Cloudflare Workers AI"
        case .ollama: return "Local Ollama"
        case .lmstudio: return "Local LM Studio"
        }
    }

    public var iconSystemName: String {
        switch self {
        case .openrouter: return "globe"
        case .codex: return "sparkles"
        case .anthropic: return "brain.head.profile"
        case .gemini: return "sparkle"
        case .deepseek: return "cpu.fill"
        case .groq: return "gauge.with.needle.fill"
        case .cerebras: return "bolt.fill"
        case .xai: return "flame.fill"
        case .qwen: return "square.3.layers.3d.down.right.fill"
        case .zai: return "shippingbox.fill"
        case .nousResearch: return "cpu"
        case .clinePass: return "key.fill"
        case .cloudflare: return "cloud.fill"
        case .ollama: return "macmini.fill"
        case .lmstudio: return "server.rack"
        }
    }

    public var brandColorHex: String {
        switch self {
        case .openrouter: return "#6366F1"
        case .codex: return "#10A37F"
        case .anthropic: return "#D97706"
        case .gemini: return "#3B82F6"
        case .deepseek: return "#0EA5E9"
        case .groq: return "#F97316"
        case .cerebras: return "#EF4444"
        case .xai: return "#EC4899"
        case .qwen: return "#8B5CF6"
        case .zai: return "#06B6D4"
        case .nousResearch: return "#A855F7"
        case .clinePass: return "#3B82F6"
        case .cloudflare: return "#F38020"
        case .ollama: return "#14B8A6"
        case .lmstudio: return "#8B5CF6"
        }
    }

    public var envVarName: String {
        switch self {
        case .openrouter: return "OPENROUTER_API_KEY"
        case .codex: return "CODEX_API_KEY"
        case .anthropic: return "ANTHROPIC_API_KEY"
        case .gemini: return "GEMINI_API_KEY"
        case .deepseek: return "DEEPSEEK_API_KEY"
        case .groq: return "GROQ_API_KEY"
        case .cerebras: return "CEREBRAS_API_KEY"
        case .xai: return "XAI_API_KEY"
        case .qwen: return "DASHSCOPE_API_KEY"
        case .zai: return "ZAI_API_KEY"
        case .nousResearch: return "NOUS_API_KEY"
        case .clinePass: return "CLINE_PASS_KEY"
        case .cloudflare: return "CLOUDFLARE_API_TOKEN"
        case .ollama: return "OLLAMA_BASE_URL"
        case .lmstudio: return "LMSTUDIO_BASE_URL"
        }
    }

    public var defaultBaseUrl: String {
        switch self {
        case .openrouter: return "https://openrouter.ai/api/v1"
        case .codex: return "https://api.openai.com/v1"
        case .anthropic: return "https://api.anthropic.com/v1"
        case .gemini: return "https://generativelanguage.googleapis.com/v1beta"
        case .deepseek: return "https://api.deepseek.com"
        case .groq: return "https://api.groq.com/openai/v1"
        case .cerebras: return "https://api.cerebras.ai/v1"
        case .xai: return "https://api.x.ai/v1"
        case .qwen: return "https://dashscope.aliyuncs.com/compatible-mode/v1"
        case .zai: return "https://open.bigmodel.cn/api/paas/v4"
        case .nousResearch: return "https://inference-api.nousresearch.com/v1"
        case .clinePass: return "https://api.cline.bot/api/v1"
        case .cloudflare: return "https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1"
        case .ollama: return "http://localhost:11434"
        case .lmstudio: return "http://localhost:1234/v1"
        }
    }

    public var description: String {
        switch self {
        case .openrouter: return "Unified API for 300+ frontier & open-source AI models"
        case .codex: return "ChatGPT Subscription & OpenAI Codex models"
        case .anthropic: return "Anthropic Claude frontier hybrid reasoning & coding"
        case .gemini: return "Google Gemini 2M massive context multimodal models"
        case .deepseek: return "DeepSeek 671B full open reasoning & coding models"
        case .groq: return "Blazing fast LPU inference hardware (400+ tok/s)"
        case .cerebras: return "Ultra-fast Cerebras Wafer-Scale Engine inference (2000 tok/s)"
        case .xai: return "xAI Grok reasoning & real-time perception models"
        case .qwen: return "Alibaba Qwen LLM & deep reasoning models"
        case .zai: return "Zhipu AI GLM series bilingual models"
        case .nousResearch: return "Nous Research high-performance inference API"
        case .clinePass: return "ClinePass managed model access pass"
        case .cloudflare: return "Cloudflare Workers AI serverless inference network"
        case .ollama: return "100% private local models running on your Mac"
        case .lmstudio: return "Local LLM server running on your Mac"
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
    public let isNew: Bool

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
        isCustomOrDynamic: Bool = false,
        isNew: Bool = false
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
        self.isNew = isNew
    }

    public var contextFormatted: String {
        if contextWindowTokens >= 1_000_000 {
            let m = Double(contextWindowTokens) / 1_000_000.0
            return String(format: "%.1fM", m).replacingOccurrences(of: ".0M", with: "M")
        } else {
            let k = contextWindowTokens / 1000
            return "\(k)K"
        }
    }

    // MARK: - Curated Predefined Models Mirroring codemarie-new

    // MARK: 1. DeepSeek AI (https://api.deepseek.com/models)
    public static let deepseekChat = LumiModel(
        id: "deepseek-chat",
        name: "DeepSeek V3",
        provider: .deepseek,
        contextWindowTokens: 128_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.27, outputPricePerMillion: 1.10, cacheReadPrice: 0.07),
        category: .fastFree,
        description: "DeepSeek V3 flagship general intelligence and coding workhorse."
    )

    public static let deepseekReasoner = LumiModel(
        id: "deepseek-reasoner",
        name: "DeepSeek R1 (671B)",
        provider: .deepseek,
        contextWindowTokens: 128_000,
        maxOutputTokens: 16_384,
        supportsVision: false,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.55, outputPricePerMillion: 2.19, cacheReadPrice: 0.14),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000, defaultBudgetTokens: 12_000),
        category: .reasoning,
        description: "DeepSeek 671B Full Open Reasoning with transparent chain-of-thought.",
        isNew: true
    )

    public static let deepseekR1 = deepseekReasoner

    public static let deepseekCoder = LumiModel(
        id: "deepseek-coder",
        name: "DeepSeek Coder V2.5",
        provider: .deepseek,
        contextWindowTokens: 128_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.14, outputPricePerMillion: 0.28),
        category: .coding,
        description: "DeepSeek specialized polyglot code generation and refactoring engine."
    )

    public static let deepseekV3_0324 = LumiModel(
        id: "deepseek-ai/DeepSeek-V3-0324",
        name: "DeepSeek V3 (0324)",
        provider: .deepseek,
        contextWindowTokens: 163_840,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.77, outputPricePerMillion: 0.77),
        category: .recommended,
        description: "Fast general-purpose LLM with enhanced reasoning capabilities."
    )

    public static let deepseekR1_0528 = LumiModel(
        id: "deepseek-ai/DeepSeek-R1-0528",
        name: "DeepSeek R1 (0528 Update)",
        provider: .deepseek,
        contextWindowTokens: 163_840,
        maxOutputTokens: 16_384,
        supportsVision: false,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 2.55, outputPricePerMillion: 5.95),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000),
        category: .reasoning,
        description: "Latest revision of DeepSeek R1 reasoning model with step-by-step thinking.",
        isNew: true
    )

    public static let deepseekV31Terminus = LumiModel(
        id: "DeepSeek-V3.1-Terminus",
        name: "DeepSeek V3.1 Terminus",
        provider: .deepseek,
        contextWindowTokens: 131_072,
        maxOutputTokens: 7_168,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 3.00, outputPricePerMillion: 4.50),
        category: .frontier,
        description: "DeepSeek V3.1 Terminus hybrid reasoning and long horizon agentic execution."
    )

    // MARK: 2. Groq LPU (https://api.groq.com/openai/v1/models)
    public static let groqLlama33_70b = LumiModel(
        id: "llama-3.3-70b-versatile",
        name: "Llama 3.3 70B (Groq 400 tps)",
        provider: .groq,
        contextWindowTokens: 131_072,
        maxOutputTokens: 32_768,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.59, outputPricePerMillion: 0.79),
        category: .fastFree,
        description: "Meta's latest Llama 3.3 70B model with ultra-fast 400+ tokens/sec inference."
    )

    public static let groqLlama31_8b = LumiModel(
        id: "llama-3.1-8b-instant",
        name: "Llama 3.1 8B Instant (Groq)",
        provider: .groq,
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.05, outputPricePerMillion: 0.08),
        category: .fastFree,
        description: "Fast and efficient Llama 3.1 8B model with 800+ tokens/sec latency."
    )

    public static let groqLlama4Maverick = LumiModel(
        id: "meta-llama/llama-4-maverick-17b-128e-instruct",
        name: "Llama 4 Maverick 17B (Groq)",
        provider: .groq,
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: true,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.20, outputPricePerMillion: 0.60),
        category: .recommended,
        description: "Meta's Llama 4 Maverick 17B model with 128 experts, vision, and multimodal tools.",
        isNew: true
    )

    public static let groqLlama4Scout = LumiModel(
        id: "meta-llama/llama-4-scout-17b-16e-instruct",
        name: "Llama 4 Scout 17B (Groq)",
        provider: .groq,
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: true,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.11, outputPricePerMillion: 0.34),
        category: .fastFree,
        description: "Meta's Llama 4 Scout 17B with 16 experts for lightning inference.",
        isNew: true
    )

    public static let groqDeepseekR1 = LumiModel(
        id: "deepseek-r1-distill-llama-70b",
        name: "DeepSeek R1 Distill 70B (Groq)",
        provider: .groq,
        contextWindowTokens: 131_072,
        maxOutputTokens: 16_384,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.75, outputPricePerMillion: 0.99),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000),
        category: .reasoning,
        description: "DeepSeek R1 reasoning capabilities distilled into Llama 70B architecture on Groq LPUs.",
        isNew: true
    )

    public static let groqGptOss120b = LumiModel(
        id: "openai/gpt-oss-120b",
        name: "GPT OSS 120B (Groq)",
        provider: .groq,
        contextWindowTokens: 131_072,
        maxOutputTokens: 32_766,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.15, outputPricePerMillion: 0.75),
        category: .frontier,
        description: "120B open-weight Mixture-of-Experts model optimized for strong reasoning and tool use.",
        isNew: true
    )

    public static let groqKimiK2 = LumiModel(
        id: "moonshotai/kimi-k2-instruct-0905",
        name: "Kimi K2 Instruct (Groq)",
        provider: .groq,
        contextWindowTokens: 262_144,
        maxOutputTokens: 16_384,
        supportsVision: false,
        supportsReasoning: false,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.60, outputPricePerMillion: 2.50),
        category: .coding,
        description: "Kimi K2 256k long-horizon agentic and frontend coding model."
    )

    public static let groqCompoundBeta = LumiModel(
        id: "compound-beta",
        name: "Compound Beta (Groq Routing)",
        provider: .groq,
        contextWindowTokens: 128_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.0, outputPricePerMillion: 0.0),
        category: .fastFree,
        description: "Hybrid compound model routing between Llama 4 Scout and Llama 3.3 70B."
    )

    // MARK: 3. Cerebras (https://api.cerebras.ai/v1/models)
    public static let cerebrasZaiGlm47 = LumiModel(
        id: "zai-glm-4.7",
        name: "Z.AI GLM-4.7 (Cerebras 1000 tps)",
        provider: .cerebras,
        contextWindowTokens: 131_072,
        maxOutputTokens: 40_960,
        supportsVision: false,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 2.25, outputPricePerMillion: 2.75),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000),
        category: .reasoning,
        description: "General-purpose model on Cerebras Wafer-Scale Engine at 1,000 tokens/sec.",
        isNew: true
    )

    public static let cerebrasGemma4 = LumiModel(
        id: "gemma-4-31b",
        name: "Gemma 4 31B IT (Cerebras)",
        provider: .cerebras,
        contextWindowTokens: 131_072,
        maxOutputTokens: 40_960,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.99, outputPricePerMillion: 1.49),
        category: .frontier,
        description: "Gemma 4 multimodal reasoning model on Cerebras wafer-scale hardware.",
        isNew: true
    )

    public static let cerebrasGptOss120b = LumiModel(
        id: "gpt-oss-120b",
        name: "GPT OSS 120B (Cerebras 3000 tps)",
        provider: .cerebras,
        contextWindowTokens: 131_072,
        maxOutputTokens: 40_960,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.35, outputPricePerMillion: 0.75),
        category: .fastFree,
        description: "Intelligent general purpose model with blazing 3,000 tokens/sec speed."
    )

    public static let cerebrasLlama33 = LumiModel(
        id: "llama3.3-70b",
        name: "Llama 3.3 70B (Cerebras 2000 tps)",
        provider: .cerebras,
        contextWindowTokens: 128_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.60, outputPricePerMillion: 0.60),
        category: .fastFree,
        description: "Llama 3.3 70B inference powered by Wafer-Scale Engine at 2000 tokens/s."
    )

    public static let cerebrasDeepSeekR1 = LumiModel(
        id: "deepseek-r1-distill-llama-70b",
        name: "DeepSeek R1 Distill 70B (Cerebras)",
        provider: .cerebras,
        contextWindowTokens: 128_000,
        maxOutputTokens: 16_384,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.70, outputPricePerMillion: 0.80),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000),
        category: .reasoning,
        description: "Instantaneous reasoning response with Cerebras hardware acceleration."
    )

    // MARK: 4. xAI Grok (https://api.x.ai/v1/models)
    public static let grok45 = LumiModel(
        id: "grok-4.5",
        name: "Grok 4.5 Flagship",
        provider: .xai,
        contextWindowTokens: 500_000,
        maxOutputTokens: 16_384,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 2.00, outputPricePerMillion: 10.00),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000),
        category: .frontier,
        description: "xAI's Grok 4.5 flagship model with 500K context window.",
        isNew: true
    )

    public static let grok41FastReasoning = LumiModel(
        id: "grok-4-1-fast-reasoning",
        name: "Grok 4.1 Fast Reasoning (2M ctx)",
        provider: .xai,
        contextWindowTokens: 2_000_000,
        maxOutputTokens: 30_000,
        supportsVision: false,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.20, outputPricePerMillion: 0.50),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000),
        category: .reasoning,
        description: "xAI's Grok 4.1 Reasoning Fast model with 2M massive context.",
        isNew: true
    )

    public static let grokCodeFast1 = LumiModel(
        id: "grok-code-fast-1",
        name: "Grok Code Fast 1",
        provider: .xai,
        contextWindowTokens: 256_000,
        maxOutputTokens: 16_384,
        supportsVision: false,
        supportsReasoning: false,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.20, outputPricePerMillion: 1.50),
        category: .coding,
        description: "xAI's specialized Grok Coding model for developer workflows.",
        isNew: true
    )

    public static let grok4 = LumiModel(
        id: "grok-4",
        name: "Grok 4",
        provider: .xai,
        contextWindowTokens: 262_144,
        maxOutputTokens: 8_192,
        supportsVision: true,
        supportsReasoning: false,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 3.00, outputPricePerMillion: 15.00),
        category: .recommended,
        description: "xAI Grok 4 flagship multimodal intelligence."
    )

    public static let grok3 = LumiModel(
        id: "grok-3",
        name: "Grok 3",
        provider: .xai,
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 3.00, outputPricePerMillion: 15.00),
        category: .recommended,
        description: "xAI's Grok-3 model with 131K context window."
    )

    public static let grok2Latest = LumiModel(
        id: "grok-2-latest",
        name: "Grok 2 (Latest)",
        provider: .xai,
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: true,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 2.00, outputPricePerMillion: 10.00),
        category: .recommended,
        description: "xAI's Grok-2 latest version with real-time web integration."
    )

    // MARK: 5. Qwen / DashScope (https://dashscope.aliyuncs.com/compatible-mode/v1/models)
    public static let qwen3_235b = LumiModel(
        id: "qwen3-235b",
        name: "Qwen 3 235B",
        provider: .qwen,
        contextWindowTokens: 65_536,
        maxOutputTokens: 4_096,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.40, outputPricePerMillion: 0.80),
        category: .frontier,
        description: "Alibaba Qwen 3 flagship 235B mixture-of-experts model.",
        isNew: true
    )

    public static let qwen3_32b = LumiModel(
        id: "qwen3-32b",
        name: "Qwen 3 32B",
        provider: .qwen,
        contextWindowTokens: 32_768,
        maxOutputTokens: 4_096,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.40, outputPricePerMillion: 0.80),
        category: .recommended,
        description: "Compact Qwen 3 32B model for high speed coding and chat.",
        isNew: true
    )

    public static let qwenMax = LumiModel(
        id: "qwen-max",
        name: "Qwen Max",
        provider: .qwen,
        contextWindowTokens: 128_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 1.60, outputPricePerMillion: 4.80),
        category: .frontier,
        description: "Flagship Qwen model with top benchmark scores across coding and math."
    )

    public static let qwenPlus = LumiModel(
        id: "qwen-plus",
        name: "Qwen Plus",
        provider: .qwen,
        contextWindowTokens: 128_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.40, outputPricePerMillion: 1.20),
        category: .recommended,
        description: "Balanced Qwen Plus model for general multi-turn workflows."
    )

    public static let qwen25Coder32b = LumiModel(
        id: "qwen2.5-coder-32b-instruct",
        name: "Qwen 2.5 Coder 32B",
        provider: .qwen,
        contextWindowTokens: 128_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.18, outputPricePerMillion: 0.36),
        category: .coding,
        description: "Alibaba specialized software engineering and polyglot coding model."
    )

    public static let qwenQvq72b = LumiModel(
        id: "qvq-72b-preview",
        name: "Qwen QVQ 72B (Visual Reasoning)",
        provider: .qwen,
        contextWindowTokens: 128_000,
        maxOutputTokens: 16_384,
        supportsVision: true,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.80, outputPricePerMillion: 2.40),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000),
        category: .reasoning,
        description: "Visual reasoning model with step-by-step thinking for images and diagrams.",
        isNew: true
    )

    // MARK: 6. Z AI / GLM (https://open.bigmodel.cn/api/paas/v4/models)
    public static let zaiGlm52 = LumiModel(
        id: "glm-5.2",
        name: "GLM-5.2 (1M ctx)",
        provider: .zai,
        contextWindowTokens: 1_000_000,
        maxOutputTokens: 128_000,
        supportsVision: false,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 1.40, outputPricePerMillion: 4.40, cacheReadPrice: 0.28),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000),
        category: .frontier,
        description: "Zhipu AI flagship GLM-5.2 with 1M context window and 128k output limit.",
        isNew: true
    )

    public static let zaiGlm51 = LumiModel(
        id: "glm-5.1",
        name: "GLM-5.1",
        provider: .zai,
        contextWindowTokens: 200_000,
        maxOutputTokens: 128_000,
        supportsVision: false,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 1.40, outputPricePerMillion: 4.40),
        category: .reasoning,
        description: "GLM-5.1 high-reasoning bilingual model."
    )

    public static let zaiGlm5Turbo = LumiModel(
        id: "glm-5-turbo",
        name: "GLM-5 Turbo",
        provider: .zai,
        contextWindowTokens: 200_000,
        maxOutputTokens: 131_072,
        supportsVision: false,
        supportsReasoning: false,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 1.20, outputPricePerMillion: 4.00),
        category: .recommended,
        description: "High speed GLM-5 Turbo model for coding and agent execution."
    )

    public static let zaiGlm47 = LumiModel(
        id: "glm-4.7",
        name: "GLM-4.7",
        provider: .zai,
        contextWindowTokens: 200_000,
        maxOutputTokens: 131_000,
        supportsVision: false,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.60, outputPricePerMillion: 2.20),
        category: .reasoning,
        description: "GLM-4.7 general reasoning model with agentic tool calling."
    )

    public static let zaiGlm4Flash = LumiModel(
        id: "glm-4-flash",
        name: "GLM-4 Flash (Free)",
        provider: .zai,
        contextWindowTokens: 128_000,
        maxOutputTokens: 4_096,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.0, outputPricePerMillion: 0.0),
        category: .fastFree,
        description: "High-speed free tier GLM model for general workloads."
    )

    // MARK: 7. Nous Research (https://api.nousresearch.com/v1/models)
    public static let nousHermes3_405b = LumiModel(
        id: "hermes-3-llama-3.1-405b",
        name: "Hermes 3 (405B)",
        provider: .nousResearch,
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 1.50, outputPricePerMillion: 3.50),
        category: .frontier,
        description: "Nous Research Flagship 405B Frontier Open-Weights Model with deep steerability."
    )

    public static let nousHermes3_70b = LumiModel(
        id: "hermes-3-llama-3.1-70b",
        name: "Hermes 3 (70B)",
        provider: .nousResearch,
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.40, outputPricePerMillion: 0.80),
        category: .recommended,
        description: "Nous Research Hermes 3 70B with steerable agent behaviors."
    )

    public static let nousDeepHermes3 = LumiModel(
        id: "deephermes-3-llama-3-8b-preview",
        name: "DeepHermes 3 (8B CoT)",
        provider: .nousResearch,
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.20, outputPricePerMillion: 0.40),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 16_000),
        category: .reasoning,
        description: "Nous Research reasoning model with internal chain-of-thought.",
        isNew: true
    )

    // MARK: 8. ClinePass (https://api.cline.bot/api/v1)
    public static let clinePassQwen37Max = LumiModel(
        id: "cline-pass/qwen3.7-max",
        name: "Qwen3.7 Max (ClinePass)",
        provider: .clinePass,
        contextWindowTokens: 1_000_000,
        maxOutputTokens: 65_536,
        supportsVision: false,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 1.25, outputPricePerMillion: 3.75, cacheReadPrice: 0.25, cacheWritePrice: 1.5625),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000),
        category: .frontier,
        description: "Qwen 3.7 Max with 1M context window via ClinePass.",
        isNew: true
    )

    public static let clinePassQwen37Plus = LumiModel(
        id: "cline-pass/qwen3.7-plus",
        name: "Qwen3.7 Plus (ClinePass)",
        provider: .clinePass,
        contextWindowTokens: 1_000_000,
        maxOutputTokens: 65_536,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.32, outputPricePerMillion: 1.28, cacheReadPrice: 0.064, cacheWritePrice: 0.40),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000),
        category: .recommended,
        description: "Qwen 3.7 Plus multimodal with 1M context via ClinePass.",
        isNew: true
    )

    public static let clinePassMiniMaxM3 = LumiModel(
        id: "cline-pass/minimax-m3",
        name: "MiniMax-M3 (ClinePass)",
        provider: .clinePass,
        contextWindowTokens: 524_288,
        maxOutputTokens: 512_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.30, outputPricePerMillion: 1.20, cacheReadPrice: 0.06),
        category: .reasoning,
        description: "MiniMax-M3 reasoning & vision with 524k context window.",
        isNew: true
    )

    public static let clinePassMiMo25Pro = LumiModel(
        id: "cline-pass/mimo-v2.5-pro",
        name: "MiMo-V2.5-Pro (ClinePass)",
        provider: .clinePass,
        contextWindowTokens: 1_048_576,
        maxOutputTokens: 131_072,
        supportsVision: false,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.435, outputPricePerMillion: 0.87, cacheReadPrice: 0.0036),
        category: .frontier,
        description: "MiMo V2.5 Pro 1M context reasoning via ClinePass.",
        isNew: true
    )

    public static let clinePassGlm52 = LumiModel(
        id: "cline-pass/glm-5.2",
        name: "GLM-5.2 (ClinePass)",
        provider: .clinePass,
        contextWindowTokens: 1_048_576,
        maxOutputTokens: 32_768,
        supportsVision: false,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.93, outputPricePerMillion: 3.00, cacheReadPrice: 0.18),
        category: .frontier,
        description: "GLM-5.2 flagship 1M context via ClinePass.",
        isNew: true
    )

    public static let clinePassDeepSeekV4Flash = LumiModel(
        id: "cline-pass/deepseek-v4-flash",
        name: "DeepSeek V4 Flash (ClinePass)",
        provider: .clinePass,
        contextWindowTokens: 1_048_576,
        maxOutputTokens: 16_384,
        supportsVision: false,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.09, outputPricePerMillion: 0.18, cacheReadPrice: 0.018),
        category: .fastFree,
        description: "DeepSeek V4 Flash ultra-low cost high velocity reasoning via ClinePass.",
        isNew: true
    )

    public static let clinePassDeepSeekV4Pro = LumiModel(
        id: "cline-pass/deepseek-v4-pro",
        name: "DeepSeek V4 Pro (ClinePass)",
        provider: .clinePass,
        contextWindowTokens: 1_048_576,
        maxOutputTokens: 384_000,
        supportsVision: false,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.435, outputPricePerMillion: 0.87, cacheReadPrice: 0.003625),
        category: .reasoning,
        description: "DeepSeek V4 Pro frontier reasoning with 1M context via ClinePass.",
        isNew: true
    )

    public static let clinePassKimiK27Code = LumiModel(
        id: "cline-pass/kimi-k2.7-code",
        name: "Kimi K2.7 Code (ClinePass)",
        provider: .clinePass,
        contextWindowTokens: 262_144,
        maxOutputTokens: 16_384,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.74, outputPricePerMillion: 3.50, cacheReadPrice: 0.15),
        category: .coding,
        description: "Kimi K2.7 Code specialized agentic software engineering via ClinePass.",
        isNew: true
    )

    public static let clinePassClaude37 = LumiModel(
        id: "cline-pass/claude-3-7-sonnet",
        name: "Claude 3.7 Sonnet (ClinePass)",
        provider: .clinePass,
        contextWindowTokens: 200_000,
        maxOutputTokens: 64_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 3.00, outputPricePerMillion: 15.00),
        category: .reasoning,
        description: "ClinePass managed Claude 3.7 Sonnet access.",
        isNew: true
    )

    public static let clinePassDeepseekR1 = LumiModel(
        id: "cline-pass/deepseek-r1",
        name: "DeepSeek R1 (ClinePass)",
        provider: .clinePass,
        contextWindowTokens: 128_000,
        maxOutputTokens: 16_384,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.55, outputPricePerMillion: 2.19),
        category: .reasoning,
        description: "ClinePass managed DeepSeek R1 reasoning model."
    )

    public static let clinePassGpt4o = LumiModel(
        id: "cline-pass/gpt-4o",
        name: "GPT-4o (ClinePass)",
        provider: .clinePass,
        contextWindowTokens: 128_000,
        maxOutputTokens: 16_384,
        supportsVision: true,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 2.50, outputPricePerMillion: 10.00),
        category: .recommended,
        description: "ClinePass managed GPT-4o omni-modal access."
    )

    // MARK: 9. Cloudflare Workers AI (https://developers.cloudflare.com/workers-ai/models/)
    public static let cloudflareGlm47 = LumiModel(
        id: "@cf/zai-org/glm-4.7-flash",
        name: "GLM-4.7 Flash (Cloudflare)",
        provider: .cloudflare,
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.06, outputPricePerMillion: 0.40),
        category: .fastFree,
        description: "Cloudflare Serverless fast multilingual text generation model.",
        isNew: true
    )

    public static let cloudflareLlama33 = LumiModel(
        id: "@cf/meta/llama-3.3-70b-instruct-fp8-v2",
        name: "Llama 3.3 70B (Cloudflare)",
        provider: .cloudflare,
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.60, outputPricePerMillion: 0.80),
        category: .coding,
        description: "Cloudflare hosted high-performance Llama 3.3 70B model."
    )

    public static let cloudflareDeepseekR1 = LumiModel(
        id: "@cf/deepseek-ai/deepseek-r1-distill-qwen-32b",
        name: "DeepSeek R1 Distill 32B (Cloudflare)",
        provider: .cloudflare,
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.30, outputPricePerMillion: 0.50),
        category: .reasoning,
        description: "DeepSeek R1 reasoning model distilled on Qwen 32B via Cloudflare."
    )

    public static let cloudflareKimiK25 = LumiModel(
        id: "@cf/moonshotai/kimi-k2.5",
        name: "Kimi K2.5 (Cloudflare)",
        provider: .cloudflare,
        contextWindowTokens: 262_144,
        maxOutputTokens: 32_768,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.60, outputPricePerMillion: 3.00),
        category: .frontier,
        description: "Kimi K2.5 frontier-scale open model with 256k context and vision.",
        isNew: true
    )

    public static let cloudflareClaudeOpus47 = LumiModel(
        id: "@cf/anthropic/claude-opus-4.7",
        name: "Claude Opus 4.7 (Cloudflare)",
        provider: .cloudflare,
        contextWindowTokens: 1_000_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 5.00, outputPricePerMillion: 25.00),
        category: .frontier,
        description: "Claude Opus 4.7 1M context on Cloudflare enterprise gateway.",
        isNew: true
    )

    // MARK: 10. OpenAI / Codex (ChatGPT Plus/Pro Subscription & API)
    public static let gpt56Sol = LumiModel(
        id: "gpt-5.6-sol",
        name: "GPT-5.6 Sol",
        provider: .codex,
        contextWindowTokens: 372_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000, defaultBudgetTokens: 16_000),
        category: .frontier,
        description: "GPT-5.6 Sol: OpenAI's latest flagship coding model via ChatGPT subscription.",
        isNew: true
    )

    public static let gpt56SolPro = LumiModel(
        id: "gpt-5.6-sol-pro",
        name: "GPT-5.6 Sol Pro",
        provider: .codex,
        contextWindowTokens: 372_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 128_000, defaultBudgetTokens: 32_000),
        category: .frontier,
        description: "GPT-5.6 Sol Pro: High-effort reasoning flagship model via ChatGPT subscription.",
        isNew: true
    )

    public static let gpt56Terra = LumiModel(
        id: "gpt-5.6-terra",
        name: "GPT-5.6 Terra",
        provider: .codex,
        contextWindowTokens: 372_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000, defaultBudgetTokens: 16_000),
        category: .recommended,
        description: "GPT-5.6 Terra: Balanced flagship coding model via ChatGPT subscription.",
        isNew: true
    )

    public static let gpt56TerraPro = LumiModel(
        id: "gpt-5.6-terra-pro",
        name: "GPT-5.6 Terra Pro",
        provider: .codex,
        contextWindowTokens: 372_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 128_000, defaultBudgetTokens: 32_000),
        category: .reasoning,
        description: "GPT-5.6 Terra Pro: High-effort reasoning balanced model via ChatGPT subscription.",
        isNew: true
    )

    public static let gpt56Luna = LumiModel(
        id: "gpt-5.6-luna",
        name: "GPT-5.6 Luna",
        provider: .codex,
        contextWindowTokens: 372_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000, defaultBudgetTokens: 8_000),
        category: .fastFree,
        description: "GPT-5.6 Luna: High-velocity flagship coding model via ChatGPT subscription.",
        isNew: true
    )

    public static let gpt56LunaPro = LumiModel(
        id: "gpt-5.6-luna-pro",
        name: "GPT-5.6 Luna Pro",
        provider: .codex,
        contextWindowTokens: 372_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000, defaultBudgetTokens: 16_000),
        category: .reasoning,
        description: "GPT-5.6 Luna Pro: High-effort reasoning high-velocity model via ChatGPT subscription.",
        isNew: true
    )

    public static let gpt55Codex = LumiModel(
        id: "gpt-5.5",
        name: "GPT-5.5 Codex",
        provider: .codex,
        contextWindowTokens: 272_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000),
        category: .coding,
        description: "GPT-5.5 Codex: OpenAI flagship coding model via ChatGPT subscription.",
        isNew: true
    )

    public static let gpt54Codex = LumiModel(
        id: "gpt-5.4",
        name: "GPT-5.4 Codex",
        provider: .codex,
        contextWindowTokens: 272_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
        category: .coding,
        description: "GPT-5.4 Codex: High performance model via ChatGPT subscription."
    )

    public static let gpt54Mini = LumiModel(
        id: "gpt-5.4-mini",
        name: "GPT-5.4 Mini",
        provider: .codex,
        contextWindowTokens: 272_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
        category: .fastFree,
        description: "GPT-5.4 Mini: Faster version for coding tasks via ChatGPT subscription."
    )

    public static let gpt53Codex = LumiModel(
        id: "gpt-5.3-codex",
        name: "GPT-5.3 Codex",
        provider: .codex,
        contextWindowTokens: 272_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
        category: .coding,
        description: "GPT-5.3 Codex: Frontier agentic coding model via ChatGPT subscription."
    )

    public static let gpt52Codex = LumiModel(
        id: "gpt-5.2-codex",
        name: "GPT-5.2 Codex",
        provider: .codex,
        contextWindowTokens: 400_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
        category: .coding,
        description: "GPT-5.2 Codex: OpenAI flagship coding model via ChatGPT subscription."
    )

    public static let gpt52 = LumiModel(
        id: "gpt-5.2",
        name: "GPT-5.2",
        provider: .codex,
        contextWindowTokens: 400_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0, outputPricePerMillion: 0),
        category: .recommended,
        description: "GPT-5.2 flagship multimodal model via ChatGPT subscription."
    )

    public static let o3Mini = LumiModel(
        id: "o3-mini",
        name: "o3-mini",
        provider: .codex,
        contextWindowTokens: 200_000,
        maxOutputTokens: 100_000,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 1.10, outputPricePerMillion: 4.40),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000, defaultBudgetTokens: 16_000),
        category: .reasoning,
        description: "OpenAI specialized reasoning model with deep math and coding strength.",
        isNew: true
    )

    public static let o1 = LumiModel(
        id: "o1",
        name: "o1 Full Reasoning",
        provider: .codex,
        contextWindowTokens: 200_000,
        maxOutputTokens: 100_000,
        supportsVision: true,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 15.00, outputPricePerMillion: 60.00),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000),
        category: .reasoning,
        description: "OpenAI full deliberation reasoning engine."
    )

    public static let gpt4o = LumiModel(
        id: "gpt-4o",
        name: "GPT-4o",
        provider: .codex,
        contextWindowTokens: 128_000,
        maxOutputTokens: 16_384,
        supportsVision: true,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 2.50, outputPricePerMillion: 10.00),
        category: .recommended,
        description: "OpenAI high-intelligence flagship multimodal model."
    )

    public static let gpt4oMini = LumiModel(
        id: "gpt-4o-mini",
        name: "GPT-4o Mini",
        provider: .codex,
        contextWindowTokens: 128_000,
        maxOutputTokens: 16_384,
        supportsVision: true,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.15, outputPricePerMillion: 0.60),
        category: .fastFree,
        description: "Fast, lightweight multimodal model for low latency applications."
    )

    // MARK: 11. Anthropic Claude
    public static let claudeOpus47 = LumiModel(
        id: "claude-opus-4-7",
        name: "Claude 4.7 Opus",
        provider: .anthropic,
        contextWindowTokens: 1_000_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 5.00, outputPricePerMillion: 25.00, cacheReadPrice: 0.50, cacheWritePrice: 6.25),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 128_000),
        category: .frontier,
        description: "Anthropic Claude 4.7 Opus: Most capable autonomous model for long-horizon agentic work with 1M context.",
        isNew: true
    )

    public static let claudeOpus46 = LumiModel(
        id: "claude-opus-4-6",
        name: "Claude 4.6 Opus",
        provider: .anthropic,
        contextWindowTokens: 1_000_000,
        maxOutputTokens: 128_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 5.00, outputPricePerMillion: 25.00, cacheReadPrice: 0.50, cacheWritePrice: 6.25),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 128_000),
        category: .frontier,
        description: "Anthropic Claude 4.6 Opus with 1M context window and advanced reasoning.",
        isNew: true
    )

    public static let claudeOpus45 = LumiModel(
        id: "claude-opus-4-5-20251101",
        name: "Claude 4.5 Opus",
        provider: .anthropic,
        contextWindowTokens: 200_000,
        maxOutputTokens: 64_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 5.00, outputPricePerMillion: 25.00, cacheReadPrice: 0.50, cacheWritePrice: 6.25),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000),
        category: .frontier,
        description: "Anthropic Claude 4.5 Opus complex synthesis and reasoning engine.",
        isNew: true
    )

    public static let claudeSonnet46 = LumiModel(
        id: "claude-sonnet-4-6",
        name: "Claude 4.6 Sonnet",
        provider: .anthropic,
        contextWindowTokens: 1_000_000,
        maxOutputTokens: 64_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 3.00, outputPricePerMillion: 15.00, cacheReadPrice: 0.30, cacheWritePrice: 3.75),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000),
        category: .reasoning,
        description: "Anthropic Claude 4.6 Sonnet: 1M context balanced model offering strong coding and reasoning.",
        isNew: true
    )

    public static let claudeSonnet45 = LumiModel(
        id: "claude-sonnet-4-5-20250929",
        name: "Claude 4.5 Sonnet",
        provider: .anthropic,
        contextWindowTokens: 200_000,
        maxOutputTokens: 64_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 3.00, outputPricePerMillion: 15.00, cacheReadPrice: 0.30, cacheWritePrice: 3.75),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000),
        category: .frontier,
        description: "Anthropic Claude 4.5 Sonnet flagship reasoning & full-stack software engineer.",
        isNew: true
    )

    public static let claudeHaiku45 = LumiModel(
        id: "claude-haiku-4-5-20251001",
        name: "Claude 4.5 Haiku",
        provider: .anthropic,
        contextWindowTokens: 200_000,
        maxOutputTokens: 64_000,
        supportsVision: true,
        supportsReasoning: true,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 1.00, outputPricePerMillion: 5.00, cacheReadPrice: 0.10, cacheWritePrice: 1.25),
        category: .fastFree,
        description: "Anthropic Claude 4.5 Haiku fast intelligence with reasoning.",
        isNew: true
    )

    public static let claude37Sonnet = LumiModel(
        id: "claude-3-7-sonnet-20250219",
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
        description: "Anthropic frontier hybrid reasoning & coding engine with dynamic thinking budget.",
        isNew: true
    )

    public static let claude35Sonnet = LumiModel(
        id: "claude-3-5-sonnet-20241022",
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

    public static let claude35Haiku = LumiModel(
        id: "claude-3-5-haiku-20241022",
        name: "Claude 3.5 Haiku",
        provider: .anthropic,
        contextWindowTokens: 200_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 0.80, outputPricePerMillion: 4.00),
        category: .fastFree,
        description: "High-speed lightweight Anthropic model."
    )

    public static let claude3Opus = LumiModel(
        id: "claude-3-opus-20240229",
        name: "Claude 3 Opus",
        provider: .anthropic,
        contextWindowTokens: 200_000,
        maxOutputTokens: 4_096,
        supportsVision: true,
        supportsReasoning: false,
        supportsPromptCache: true,
        pricing: ModelPricing(inputPricePerMillion: 15.00, outputPricePerMillion: 75.00),
        category: .frontier,
        description: "Complex reasoning and deep synthesis model."
    )

    // MARK: 12. Google Gemini
    public static let gemini31Pro = LumiModel(
        id: "gemini-3.1-pro-preview",
        name: "Gemini 3.1 Pro (Preview)",
        provider: .gemini,
        contextWindowTokens: 2_000_000,
        maxOutputTokens: 65_536,
        supportsVision: true,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 1.25, outputPricePerMillion: 5.00),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 64_000),
        category: .frontier,
        description: "Google's next-gen 3.1 Pro frontier reasoning model.",
        isNew: true
    )

    public static let gemini25Pro = LumiModel(
        id: "gemini-2.5-pro",
        name: "Gemini 2.5 Pro",
        provider: .gemini,
        contextWindowTokens: 2_000_000,
        maxOutputTokens: 16_384,
        supportsVision: true,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 1.25, outputPricePerMillion: 5.00),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000),
        category: .reasoning,
        description: "Google 2M ultra-massive context window multimodal frontier model.",
        isNew: true
    )

    public static let gemini20Flash = LumiModel(
        id: "gemini-2.0-flash",
        name: "Gemini 2.0 Flash",
        provider: .gemini,
        contextWindowTokens: 1_000_000,
        maxOutputTokens: 8_192,
        supportsVision: true,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.10, outputPricePerMillion: 0.40),
        category: .fastFree,
        description: "Next-gen high-speed Google multimodal intelligence."
    )

    public static let gemini20FlashThinking = LumiModel(
        id: "gemini-2.0-flash-thinking-exp",
        name: "Gemini 2.0 Flash Thinking",
        provider: .gemini,
        contextWindowTokens: 1_000_000,
        maxOutputTokens: 65_536,
        supportsVision: true,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.0, outputPricePerMillion: 0.0),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000),
        category: .fastFree,
        description: "Fast reasoning model with high speed and zero inference cost on preview.",
        isNew: true
    )

    // MARK: 13. OpenRouter Curated
    public static let openrouterClaude37Sonnet = LumiModel(
        id: "anthropic/claude-3.7-sonnet",
        name: "Claude 3.7 Sonnet (OpenRouter)",
        provider: .openrouter,
        contextWindowTokens: 200_000,
        maxOutputTokens: 64_000,
        supportsVision: true,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 3.00, outputPricePerMillion: 15.00),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000),
        category: .reasoning,
        description: "Anthropic Claude 3.7 hybrid reasoning via OpenRouter.",
        isNew: true
    )

    public static let openrouterDeepseekR1 = LumiModel(
        id: "deepseek/deepseek-r1",
        name: "DeepSeek R1 (OpenRouter)",
        provider: .openrouter,
        contextWindowTokens: 128_000,
        maxOutputTokens: 16_384,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.55, outputPricePerMillion: 2.19),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 32_000),
        category: .reasoning,
        description: "DeepSeek 671B Full Open Reasoning via OpenRouter.",
        isNew: true
    )

    public static let openrouterGpt4o = LumiModel(
        id: "openai/gpt-4o",
        name: "GPT-4o (OpenRouter)",
        provider: .openrouter,
        contextWindowTokens: 128_000,
        maxOutputTokens: 16_384,
        supportsVision: true,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 2.50, outputPricePerMillion: 10.00),
        category: .recommended,
        description: "OpenAI flagship omni-modal reasoning & vision via OpenRouter."
    )

    public static let openrouterGeminiFlashThinking = LumiModel(
        id: "google/gemini-2.0-flash-thinking-exp:free",
        name: "Gemini 2.0 Flash Thinking (Free)",
        provider: .openrouter,
        contextWindowTokens: 1_000_000,
        maxOutputTokens: 65_536,
        supportsVision: true,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.0, outputPricePerMillion: 0.0),
        category: .fastFree,
        description: "Google 1M context reasoning engine available 100% free via OpenRouter.",
        isNew: true
    )

    // MARK: 14. Local Ollama
    public static let ollamaDeepSeekR1 = LumiModel(
        id: "ollama/deepseek-r1:8b",
        name: "Ollama: DeepSeek R1 8B",
        provider: .ollama,
        contextWindowTokens: 64_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.0, outputPricePerMillion: 0.0),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 16_000),
        category: .local,
        description: "100% private local reasoning running directly on your Mac Apple Silicon via Ollama."
    )

    public static let ollamaLlama33 = LumiModel(
        id: "ollama/llama3.3:70b",
        name: "Ollama: Llama 3.3 70B",
        provider: .ollama,
        contextWindowTokens: 128_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.0, outputPricePerMillion: 0.0),
        category: .local,
        description: "Meta flagship 70B running 100% locally via Ollama."
    )

    public static let ollamaQwen25Coder = LumiModel(
        id: "ollama/qwen2.5-coder:14b",
        name: "Ollama: Qwen 2.5 Coder 14B",
        provider: .ollama,
        contextWindowTokens: 64_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.0, outputPricePerMillion: 0.0),
        category: .local,
        description: "Specialized coding LLM running 100% locally on your Mac via Ollama."
    )

    // MARK: 15. Local LM Studio
    public static let lmStudioDeepSeekR1 = LumiModel(
        id: "lmstudio/deepseek-r1-distill-qwen-14b",
        name: "LM Studio: DeepSeek R1 Distill 14B",
        provider: .lmstudio,
        contextWindowTokens: 64_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: true,
        pricing: ModelPricing(inputPricePerMillion: 0.0, outputPricePerMillion: 0.0),
        thinkingConfig: ThinkingConfig(supportsThinking: true, maxBudgetTokens: 16_000),
        category: .local,
        description: "100% private local reasoning running via LM Studio Local Server."
    )

    public static let lmStudioLlama32 = LumiModel(
        id: "lmstudio/llama-3.2-3b-instruct",
        name: "LM Studio: Llama 3.2 3B",
        provider: .lmstudio,
        contextWindowTokens: 128_000,
        maxOutputTokens: 4_096,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.0, outputPricePerMillion: 0.0),
        category: .local,
        description: "Ultra-compact fast local model running via LM Studio."
    )

    public static let lmStudioQwen25Coder = LumiModel(
        id: "lmstudio/qwen2.5-coder-7b-instruct",
        name: "LM Studio: Qwen 2.5 Coder 7B",
        provider: .lmstudio,
        contextWindowTokens: 32_000,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: false,
        pricing: ModelPricing(inputPricePerMillion: 0.0, outputPricePerMillion: 0.0),
        category: .local,
        description: "Private local code generation engine running via LM Studio."
    )

    // MARK: - Master Array of All Predefined Models

    public static let allPredefined: [LumiModel] = [
        // DeepSeek AI (https://api.deepseek.com/models)
        deepseekChat,
        deepseekReasoner,
        deepseekCoder,
        deepseekV3_0324,
        deepseekR1_0528,
        deepseekV31Terminus,

        // Groq LPU (https://api.groq.com/openai/v1/models)
        groqLlama33_70b,
        groqLlama31_8b,
        groqLlama4Maverick,
        groqLlama4Scout,
        groqDeepseekR1,
        groqGptOss120b,
        groqKimiK2,
        groqCompoundBeta,

        // Cerebras (https://api.cerebras.ai/v1/models)
        cerebrasZaiGlm47,
        cerebrasGemma4,
        cerebrasGptOss120b,
        cerebrasLlama33,
        cerebrasDeepSeekR1,

        // xAI Grok (https://api.x.ai/v1/models)
        grok45,
        grok41FastReasoning,
        grokCodeFast1,
        grok4,
        grok3,
        grok2Latest,

        // Qwen / DashScope (https://dashscope.aliyuncs.com/compatible-mode/v1/models)
        qwen3_235b,
        qwen3_32b,
        qwenMax,
        qwenPlus,
        qwen25Coder32b,
        qwenQvq72b,

        // Z AI / GLM (https://open.bigmodel.cn/api/paas/v4/models)
        zaiGlm52,
        zaiGlm51,
        zaiGlm5Turbo,
        zaiGlm47,
        zaiGlm4Flash,

        // Nous Research (https://api.nousresearch.com/v1/models)
        nousHermes3_405b,
        nousHermes3_70b,
        nousDeepHermes3,

        // ClinePass (https://api.cline.bot/api/v1)
        clinePassQwen37Max,
        clinePassQwen37Plus,
        clinePassMiniMaxM3,
        clinePassMiMo25Pro,
        clinePassGlm52,
        clinePassDeepSeekV4Flash,
        clinePassDeepSeekV4Pro,
        clinePassKimiK27Code,
        clinePassClaude37,
        clinePassDeepseekR1,
        clinePassGpt4o,

        // Cloudflare Workers AI (https://developers.cloudflare.com/workers-ai/models/)
        cloudflareGlm47,
        cloudflareLlama33,
        cloudflareDeepseekR1,
        cloudflareKimiK25,
        cloudflareClaudeOpus47,

        // OpenAI Codex
        gpt56Sol,
        gpt56SolPro,
        gpt56Terra,
        gpt56TerraPro,
        gpt56Luna,
        gpt56LunaPro,
        gpt55Codex,
        gpt54Codex,
        gpt54Mini,
        gpt53Codex,
        gpt52Codex,
        gpt52,
        o3Mini,
        o1,
        gpt4o,
        gpt4oMini,

        // Anthropic Claude
        claudeOpus47,
        claudeOpus46,
        claudeOpus45,
        claudeSonnet46,
        claudeSonnet45,
        claudeHaiku45,
        claude37Sonnet,
        claude35Sonnet,
        claude35Haiku,
        claude3Opus,

        // Google Gemini
        gemini31Pro,
        gemini25Pro,
        gemini20Flash,
        gemini20FlashThinking,

        // OpenRouter Curated
        openrouterClaude37Sonnet,
        openrouterDeepseekR1,
        openrouterGpt4o,
        openrouterGeminiFlashThinking,

        // Local Ollama
        ollamaDeepSeekR1,
        ollamaLlama33,
        ollamaQwen25Coder,

        // Local LM Studio
        lmStudioDeepSeekR1,
        lmStudioLlama32,
        lmStudioQwen25Coder
    ]

    public static let defaultModel = gpt56Terra
}
