import Foundation

/// Primary sidebar navigation destinations in LUMI AI Game Studio.
public enum LumiSidebarDestination: String, CaseIterable, Identifiable, Hashable, Sendable {
    case chat = "chat"
    case modelProviders = "models"
    case gameArcade = "arcade"
    case voiceRoom = "voice"
    case settings = "settings"
    case doctor = "doctor"

    public var id: String { rawValue }

    public var title: String {
        switch self {
        case .chat: return "Game Chat"
        case .modelProviders: return "AI Game Models"
        case .gameArcade: return "Game Arcade"
        case .voiceRoom: return "Voice Director"
        case .settings: return "Settings"
        case .doctor: return "Engine Doctor"
        }
    }

    public var icon: String {
        switch self {
        case .chat: return "bubble.left.and.bubble.right.fill"
        case .modelProviders: return "cpu.fill"
        case .gameArcade: return "gamecontroller.fill"
        case .voiceRoom: return "mic.fill"
        case .settings: return "gearshape.fill"
        case .doctor: return "stethoscope"
        }
    }
}
