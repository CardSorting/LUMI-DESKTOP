import Foundation

/// Represents a chat session containing a conversation transcript, state, and active settings.
public struct Session: Identifiable, Hashable, Codable {
    public let id: String
    public var title: String
    public var messages: [ChatMessage]
    public var createdAt: Date
    public var updatedAt: Date
    public var isPinned: Bool
    public var activeModelId: String
    public var workspaceDirectory: String
    public var parentSessionId: String?
    public var lastFrameIndex: Int

    public init(
        id: String = UUID().uuidString,
        title: String = "New Chat",
        messages: [ChatMessage] = [],
        createdAt: Date = Date(),
        updatedAt: Date = Date(),
        isPinned: Bool = false,
        activeModelId: String = LumiModel.defaultModel.id,
        workspaceDirectory: String = NpmEngineSyncService.shared.managedEngineDirectory,
        parentSessionId: String? = nil,
        lastFrameIndex: Int = 0
    ) {
        self.id = id
        self.title = title
        self.messages = messages
        self.createdAt = createdAt
        self.updatedAt = updatedAt
        self.isPinned = isPinned
        self.activeModelId = activeModelId
        self.workspaceDirectory = workspaceDirectory
        self.parentSessionId = parentSessionId
        self.lastFrameIndex = lastFrameIndex
    }

    public var previewSnippet: String {
        if let lastMsg = messages.last(where: { !$0.content.isEmpty }) {
            return String(lastMsg.content.prefix(70))
        }
        return "No messages yet"
    }

    public var timeCategory: String {
        let calendar = Calendar.current
        let now = Date()
        
        if calendar.isDateInToday(updatedAt) {
            return "Today"
        } else if calendar.isDateInYesterday(updatedAt) {
            return "Yesterday"
        } else if let daysAgo = calendar.dateComponents([.day], from: updatedAt, to: now).day, daysAgo <= 7 {
            return "Previous 7 Days"
        } else if let daysAgo = calendar.dateComponents([.day], from: updatedAt, to: now).day, daysAgo <= 30 {
            return "Previous 30 Days"
        } else {
            return "Older"
        }
    }
}
