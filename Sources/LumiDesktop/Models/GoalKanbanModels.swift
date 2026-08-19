import Foundation

public enum KanbanSwimlane: String, Codable, CaseIterable {
    case backlog = "Backlog"
    case inProgress = "In Progress"
    case qaVerification = "QA & Gates"
    case completed = "Completed"
    case blocked = "Blocked"

    public var badgeColor: String {
        switch self {
        case .backlog: return "#9CA3AF"
        case .inProgress: return "#3B82F6"
        case .qaVerification: return "#F59E0B"
        case .completed: return "#10A37F"
        case .blocked: return "#EF4444"
        }
    }

    public var systemIcon: String {
        switch self {
        case .backlog: return "tray.full"
        case .inProgress: return "bolt.fill"
        case .qaVerification: return "checkmark.shield"
        case .completed: return "checkmark.circle.fill"
        case .blocked: return "exclamationmark.triangle.fill"
        }
    }
}

public struct KanbanTask: Identifiable, Hashable, Codable {
    public let id: String
    public var title: String
    public var detail: String
    public var swimlane: KanbanSwimlane
    public var assignedRole: String // "UI/UX Designer", "Full-Stack Engineer", "QA Auditor", "Systems Architect"
    public var estimatedMinutes: Int
    public var gateCriteria: [String]
    public var isGatePassed: Bool
    public var priority: Int
    public var completedAt: Date?

    public init(
        id: String = UUID().uuidString,
        title: String,
        detail: String,
        swimlane: KanbanSwimlane = .backlog,
        assignedRole: String = "Full-Stack Engineer",
        estimatedMinutes: Int = 10,
        gateCriteria: [String] = [],
        isGatePassed: Bool = false,
        priority: Int = 1,
        completedAt: Date? = nil
    ) {
        self.id = id
        self.title = title
        self.detail = detail
        self.swimlane = swimlane
        self.assignedRole = assignedRole
        self.estimatedMinutes = estimatedMinutes
        self.gateCriteria = gateCriteria
        self.isGatePassed = isGatePassed
        self.priority = priority
        self.completedAt = completedAt
    }
}

public struct GoalMission: Identifiable, Hashable, Codable {
    public let id: String
    public var title: String
    public var summary: String
    public var completionPercentage: Double
    public var activeMilestoneIndex: Int
    public var milestones: [String]
    public var velocityScore: Double // Frames/sec or tasks/min

    public init(
        id: String = UUID().uuidString,
        title: String,
        summary: String,
        completionPercentage: Double = 0.0,
        activeMilestoneIndex: Int = 0,
        milestones: [String] = [],
        velocityScore: Double = 850.0
    ) {
        self.id = id
        self.title = title
        self.summary = summary
        self.completionPercentage = completionPercentage
        self.activeMilestoneIndex = activeMilestoneIndex
        self.milestones = milestones
        self.velocityScore = velocityScore
    }
}
