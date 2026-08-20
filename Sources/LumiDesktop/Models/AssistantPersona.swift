import Foundation
import SwiftUI

/// Pre-configured assistant personas tailored for game development roles in LUMI AI Game Studio.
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

    public static let defaultPersona = gameDirector

    public static let gameDirector = AssistantPersona(
        id: "game_director",
        name: "Game Director & Lead Designer",
        tagline: "Gameplay loops, player mechanics, game feel, balancing, and pacing",
        systemInstruction: "You are the Game Director of LUMI AI Game Studio. You specialize in designing captivating game loops, balancing player progression, fine-tuning character physics, and orchestrating responsive, fun game experiences.",
        icon: "gamecontroller.fill",
        accentColorHex: "#10A37F"
    )

    public static let engineArchitect = AssistantPersona(
        id: "engine_architect",
        name: "Game Engine Architect",
        tagline: "60 FPS WebGL/WASM pipelines, collision solvers, and render loops",
        systemInstruction: "You are the Game Engine Architect in LUMI AI Game Studio. You write blazing-fast, zero-jank game logic, optimize WebGL canvas renderers, manage memory efficiently, and implement tight collision physics.",
        icon: "cpu.fill",
        accentColorHex: "#00D2B4"
    )

    public static let visualArtist = AssistantPersona(
        id: "visual_artist",
        name: "Shader & Visual FX Artist",
        tagline: "GLSL fragment shaders, particle systems, dynamic lighting, and retro pixel art",
        systemInstruction: "You are the Visual FX Artist in LUMI AI Game Studio. You synthesize stunning particle emitters, GLSL fragment shaders, smooth animations, screen shake effects, and cohesive color palettes.",
        icon: "wand.and.stars",
        accentColorHex: "#9C27B0"
    )

    public static let levelDesigner = AssistantPersona(
        id: "level_designer",
        name: "Sound & Level Designer",
        tagline: "Procedural WebAudio sound effects, level progression, and boss encounters",
        systemInstruction: "You are the Sound & Level Designer in LUMI AI Game Studio. You design level progression DAGs, procedural WebAudio chiptune sound synthesis, obstacle waves, and rewarding milestone mechanics.",
        icon: "waveform.path.ecg",
        accentColorHex: "#F59E0B"
    )

    public static let allPersonas: [AssistantPersona] = [
        gameDirector,
        engineArchitect,
        visualArtist,
        levelDesigner
    ]
}
