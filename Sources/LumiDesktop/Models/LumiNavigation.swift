import Foundation

/// Primary sidebar navigation destinations in LUMI Desktop.
public enum LumiSidebarDestination: String, CaseIterable, Identifiable, Hashable, Sendable {
    case chat = "chat"
    case modelProviders = "models"
    case projectsGallery = "projects"
    case voiceRoom = "voice"
    case settings = "settings"
    case doctor = "doctor"

    public var id: String { rawValue }

    public var title: String {
        switch self {
        case .chat: return "Chat"
        case .modelProviders: return "AI Models"
        case .projectsGallery: return "Universal Foundry"
        case .voiceRoom: return "Voice Studio"
        case .settings: return "Settings"
        case .doctor: return "System Doctor"
        }
    }

    public var icon: String {
        switch self {
        case .chat: return "bubble.left.and.bubble.right.fill"
        case .modelProviders: return "cpu.fill"
        case .projectsGallery: return "square.grid.2x2.fill"
        case .voiceRoom: return "mic.fill"
        case .settings: return "gearshape.fill"
        case .doctor: return "stethoscope"
        }
    }
}
