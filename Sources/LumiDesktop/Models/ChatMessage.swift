import Foundation

public enum MessageRole: String, Codable {
    case user
    case assistant
    case system
    case tool
}

public struct AgentActivityItem: Identifiable, Hashable, Codable {
    public let id: String
    public var phase: String // "thinking", "planning", "writing", "verifying", "deploying"
    public var message: String
    public var detail: String?
    public var status: String // "in_progress", "completed", "failed"
    public var elapsedMs: Double
    public var icon: String

    public init(
        id: String = UUID().uuidString,
        phase: String,
        message: String,
        detail: String? = nil,
        status: String = "completed",
        elapsedMs: Double = 0,
        icon: String = "circle.fill"
    ) {
        self.id = id
        self.phase = phase
        self.message = message
        self.detail = detail
        self.status = status
        self.elapsedMs = elapsedMs
        self.icon = icon
    }
}

/// Represents an individual chat message in the conversation timeline with full interaction transparency.
public struct ChatMessage: Identifiable, Hashable, Codable {
    public let id: String
    public var role: MessageRole
    public var content: String
    public var isStreaming: Bool
    public var timestamp: Date
    public var frameIndex: Int?
    public var durationMs: Double?
    public var elapsedSeconds: Double?
    public var model: String?
    public var reasoningThought: String?
    public var isReasoningExpanded: Bool
    public var toolCalls: [ToolExecution]
    public var activityTrail: [AgentActivityItem]
    public var rawTerminalLog: [String]
    public var followUpSuggestions: [String]
    public var previewUrl: String?
    public var snapshot: EngineSnapshot?
    public var isError: Bool
    public var errorMessage: String?

    public init(
        id: String = UUID().uuidString,
        role: MessageRole,
        content: String,
        isStreaming: Bool = false,
        timestamp: Date = Date(),
        frameIndex: Int? = nil,
        durationMs: Double? = nil,
        elapsedSeconds: Double? = nil,
        model: String? = nil,
        reasoningThought: String? = nil,
        isReasoningExpanded: Bool = false,
        toolCalls: [ToolExecution] = [],
        activityTrail: [AgentActivityItem] = [],
        rawTerminalLog: [String] = [],
        followUpSuggestions: [String] = [],
        previewUrl: String? = nil,
        snapshot: EngineSnapshot? = nil,
        isError: Bool = false,
        errorMessage: String? = nil
    ) {
        self.id = id
        self.role = role
        self.content = content
        self.isStreaming = isStreaming
        self.timestamp = timestamp
        self.frameIndex = frameIndex
        self.durationMs = durationMs
        self.elapsedSeconds = elapsedSeconds
        self.model = model
        self.reasoningThought = reasoningThought
        self.isReasoningExpanded = isReasoningExpanded
        self.toolCalls = toolCalls
        self.activityTrail = activityTrail
        self.rawTerminalLog = rawTerminalLog
        self.followUpSuggestions = followUpSuggestions
        self.previewUrl = previewUrl
        self.snapshot = snapshot
        self.isError = isError
        self.errorMessage = errorMessage
    }
}
