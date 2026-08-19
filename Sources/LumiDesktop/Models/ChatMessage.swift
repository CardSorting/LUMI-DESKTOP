import Foundation

public enum MessageRole: String, Codable {
    case user
    case assistant
    case system
    case tool
}

/// Represents an individual chat message in the conversation timeline.
public struct ChatMessage: Identifiable, Hashable, Codable {
    public let id: String
    public var role: MessageRole
    public var content: String
    public var isStreaming: Bool
    public var timestamp: Date
    public var frameIndex: Int?
    public var durationMs: Double?
    public var model: String?
    public var reasoningThought: String?
    public var isReasoningExpanded: Bool
    public var toolCalls: [ToolExecution]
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
        model: String? = nil,
        reasoningThought: String? = nil,
        isReasoningExpanded: Bool = false,
        toolCalls: [ToolExecution] = [],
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
        self.model = model
        self.reasoningThought = reasoningThought
        self.isReasoningExpanded = isReasoningExpanded
        self.toolCalls = toolCalls
        self.snapshot = snapshot
        self.isError = isError
        self.errorMessage = errorMessage
    }
}
