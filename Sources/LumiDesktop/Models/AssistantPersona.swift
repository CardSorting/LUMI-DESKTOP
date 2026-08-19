import Foundation
import SwiftUI

/// Pre-configured assistant personas tailored for non-technical users and domain experts.
public struct AssistantPersona: Identifiable, Hashable, Codable {
    public let id: String
    public let name: String
    public let tagline: String
    public let systemInstruction: String
    public let icon: String
    public let accentColorHex: String

    public init(
        id: String,
        name: String,
        tagline: String,
        systemInstruction: String,
        icon: String,
        accentColorHex: String = "#10A37F"
    ) {
        self.id = id
        self.name = name
        self.tagline = tagline
        self.systemInstruction = systemInstruction
        self.icon = icon
        self.accentColorHex = accentColorHex
    }

    public static let defaultPersona = general

    public static let general = AssistantPersona(
        id: "general",
        name: "General Intelligence",
        tagline: "Helpful, conversational, and adaptable everyday assistant",
        systemInstruction: "You are LUMI, a friendly, ultra-fast, and precise AI assistant. Respond clearly with elegant formatting and helpful guidance.",
        icon: "sparkles",
        accentColorHex: "#10A37F"
    )

    public static let codeArchitect = AssistantPersona(
        id: "architect",
        name: "Software Architect",
        tagline: "Deterministic system design, debugging, and high-performance code",
        systemInstruction: "You are LUMI in Software Architect mode. Write clean, production-grade, type-safe code with clear architectural principles and zero fluff.",
        icon: "chevron.left.forwardslash.chevron.right",
        accentColorHex: "#00D2B4"
    )

    public static let creativeWriter = AssistantPersona(
        id: "writer",
        name: "Creative Collaborator",
        tagline: "Storytelling, copywriting, brainstorming, and persuasive writing",
        systemInstruction: "You are LUMI in Creative Writer mode. Write with vibrant prose, evocative tone, and nuanced creativity.",
        icon: "pencil.and.outline",
        accentColorHex: "#9C27B0"
    )

    public static let executive = AssistantPersona(
        id: "executive",
        name: "Executive Analyst",
        tagline: "Concise executive briefs, strategic decisions, and data synthesis",
        systemInstruction: "You are LUMI in Executive Brief mode. Synthesize complex information into direct, high-signal bullet points and actionable takeaways.",
        icon: "chart.line.uptrend.xyaxis",
        accentColorHex: "#F59E0B"
    )

    public static let allPersonas: [AssistantPersona] = [
        general,
        codeArchitect,
        creativeWriter,
        executive
    ]
}
