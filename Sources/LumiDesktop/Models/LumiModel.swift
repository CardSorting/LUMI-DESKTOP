import Foundation

/// Represents an AI model supported by the LUMI Engine and Codex/Nous providers.
public struct LumiModel: Identifiable, Hashable, Codable {
    public let id: String
    public let name: String
    public let provider: String
    public let contextWindowTokens: Int
    public let maxOutputTokens: Int
    public let supportsVision: Bool
    public let supportsReasoning: Bool
    public let description: String
    public let badgeColorHex: String

    public init(
        id: String,
        name: String,
        provider: String,
        contextWindowTokens: Int,
        maxOutputTokens: Int,
        supportsVision: Bool = true,
        supportsReasoning: Bool = false,
        description: String,
        badgeColorHex: String = "#10A37F"
    ) {
        self.id = id
        self.name = name
        self.provider = provider
        self.contextWindowTokens = contextWindowTokens
        self.maxOutputTokens = maxOutputTokens
        self.supportsVision = supportsVision
        self.supportsReasoning = supportsReasoning
        self.description = description
        self.badgeColorHex = badgeColorHex
    }

    public var contextFormatted: String {
        let k = contextWindowTokens / 1000
        return "\(k)k context"
    }

    public static let defaultModel = gpt56Terra

    public static let gpt56Terra = LumiModel(
        id: "gpt-5.6-terra",
        name: "GPT-5.6 Terra",
        provider: "OpenAI Codex",
        contextWindowTokens: 900_000,
        maxOutputTokens: 16_384,
        supportsVision: true,
        supportsReasoning: true,
        description: "Codex OAuth Flagship Reasoning Engine with deep agentic planning",
        badgeColorHex: "#10A37F"
    )

    public static let gpt56Luna = LumiModel(
        id: "gpt-5.6-luna",
        name: "GPT-5.6 Luna",
        provider: "OpenAI Codex",
        contextWindowTokens: 900_000,
        maxOutputTokens: 8_192,
        supportsVision: true,
        supportsReasoning: false,
        description: "Codex OAuth Ultra High-Velocity Low Latency Engine",
        badgeColorHex: "#00D2B4"
    )

    public static let nousHermes405B = LumiModel(
        id: "nous/hermes-3-llama-3.1-405b",
        name: "Hermes 3 (405B)",
        provider: "Nous Research",
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: true,
        description: "Nous Research Flagship 405B Frontier Open-Weights Model",
        badgeColorHex: "#9C27B0"
    )

    public static let nousHermes70B = LumiModel(
        id: "nous/hermes-3-llama-3.1-70b",
        name: "Hermes 3 (70B)",
        provider: "Nous Research",
        contextWindowTokens: 131_072,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: true,
        description: "Nous Research High-Efficiency 70B Autonomous Model",
        badgeColorHex: "#6366F1"
    )

    public static let deepHermes8B = LumiModel(
        id: "nous/deephermes-3-llama-3-8b-preview",
        name: "DeepHermes 3 (8B)",
        provider: "Nous Research",
        contextWindowTokens: 65_536,
        maxOutputTokens: 8_192,
        supportsVision: false,
        supportsReasoning: true,
        description: "Nous Research Deep Reasoning & Mathematical Model",
        badgeColorHex: "#F59E0B"
    )

    public static let allPredefined: [LumiModel] = [
        gpt56Terra,
        gpt56Luna,
        nousHermes405B,
        nousHermes70B,
        deepHermes8B
    ]
}
