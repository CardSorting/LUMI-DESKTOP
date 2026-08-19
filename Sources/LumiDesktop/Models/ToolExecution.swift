import Foundation

public enum ToolStatus: String, Codable {
    case running
    case completed
    case failed
    case cancelled
}

/// Represents an individual tool or action executed by the LUMI Agent Engine during a turn.
public struct ToolExecution: Identifiable, Hashable, Codable {
    public let id: String
    public let toolName: String
    public var parameters: [String: String]
    public var output: String?
    public var status: ToolStatus
    public var durationMs: Double
    public var startedAt: Date
    public var completedAt: Date?
    public var isExpanded: Bool

    public init(
        id: String = UUID().uuidString,
        toolName: String,
        parameters: [String: String] = [:],
        output: String? = nil,
        status: ToolStatus = .running,
        durationMs: Double = 0,
        startedAt: Date = Date(),
        completedAt: Date? = nil,
        isExpanded: Bool = false
    ) {
        self.id = id
        self.toolName = toolName
        self.parameters = parameters
        self.output = output
        self.status = status
        self.durationMs = durationMs
        self.startedAt = startedAt
        self.completedAt = completedAt
        self.isExpanded = isExpanded
    }

    public var displayIcon: String {
        switch toolName.lowercased() {
        case "view_file", "peeker", "read": return "doc.text.magnifyingglass"
        case "write_to_file", "hands", "patch": return "square.and.pencil"
        case "run_command", "terminal", "exec": return "terminal.fill"
        case "ripgrep", "grep", "search": return "magnifyingglass"
        case "broccolidb", "db": return "cylinder.split.1x2.fill"
        case "swarm", "delegate": return "person.3.sequence.fill"
        case "doctor", "health": return "stethoscope"
        case "cron": return "clock.arrow.circlepath"
        case "browser", "cdp": return "safari.fill"
        default: return "wrench.and.screwdriver.fill"
        }
    }
}
