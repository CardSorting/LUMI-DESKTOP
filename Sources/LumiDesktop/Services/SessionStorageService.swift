import Foundation

/// Manages local persistence for conversation history, message timelines, and branch forks.
@MainActor
public final class SessionStorageService: ObservableObject {
    public static let shared = SessionStorageService()

    @Published public var sessions: [Session] = []

    private let storageUrl: URL

    private init() {
        let appSupport = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first!
        let appDir = appSupport.appendingPathComponent("LumiDesktop", isDirectory: true)

        try? FileManager.default.createDirectory(at: appDir, withIntermediateDirectories: true)
        self.storageUrl = appDir.appendingPathComponent("sessions.json")

        loadSessions()
    }

    public func loadSessions() {
        guard FileManager.default.fileExists(atPath: storageUrl.path),
              let data = try? Data(contentsOf: storageUrl),
              let loaded = try? JSONDecoder().decode([Session].self, from: data),
              !loaded.isEmpty else {
            self.sessions = createDefaultStarterSessions()
            saveSessions()
            return
        }

        self.sessions = loaded
    }

    public func saveSessions() {
        do {
            let data = try JSONEncoder().encode(sessions)
            try data.write(to: storageUrl, options: .atomic)
        } catch {
            print("Failed to save sessions: \(error)")
        }
    }

    public func createNewSession(workspaceDir: String? = nil) -> Session {
        let dir = workspaceDir ?? NpmEngineSyncService.shared.managedEngineDirectory
        let newSession = Session(
            title: "New Chat",
            messages: [],
            workspaceDirectory: dir
        )
        sessions.insert(newSession, at: 0)
        saveSessions()
        return newSession
    }

    public func updateSession(_ session: Session) {
        if let index = sessions.firstIndex(where: { $0.id == session.id }) {
            sessions[index] = session
            saveSessions()
        }
    }

    public func deleteSession(id: String) {
        sessions.removeAll(where: { $0.id == id })
        if sessions.isEmpty {
            _ = createNewSession()
        }
        saveSessions()
    }

    public func togglePin(id: String) {
        if let index = sessions.firstIndex(where: { $0.id == id }) {
            sessions[index].isPinned.toggle()
            saveSessions()
        }
    }

    public func forkSession(from session: Session, at messageId: String?) -> Session {
        var branchedMessages: [ChatMessage] = []
        if let messageId = messageId, let msgIndex = session.messages.firstIndex(where: { $0.id == messageId }) {
            branchedMessages = Array(session.messages.prefix(through: msgIndex))
        } else {
            branchedMessages = session.messages
        }

        let forked = Session(
            title: "\(session.title) (Fork)",
            messages: branchedMessages,
            activeModelId: session.activeModelId,
            workspaceDirectory: session.workspaceDirectory,
            parentSessionId: session.id,
            lastFrameIndex: session.lastFrameIndex
        )

        sessions.insert(forked, at: 0)
        saveSessions()
        return forked
    }

    private func createDefaultStarterSessions() -> [Session] {
        let welcomeSnapshot = EngineSnapshot(
            frameIndex: 1,
            turnIndex: 1,
            memoryFacts: [
                "engine": "LUMI-JOY Deterministic Game Engine",
                "auth": "OpenAI Codex OAuth (ChatGPT Plus)",
                "substrate": "16MB Zero-GC ArrayBuffer Arena",
                "persistence": "BroccoliDB Sovereign Kernel"
            ],
            vfsModifiedPaths: [],
            tokenCount: 1420,
            label: "Bootstrapped Initial Frame"
        )

        let welcomeMessage = ChatMessage(
            role: .assistant,
            content: """
            # ⚡ Welcome to LUMI Agent OS

            **LUMI** is an autonomous AI agent framework engineered like a **Deterministic Game Engine**—featuring frame-perfect state snapshotting, contiguous slab memory, and biological osmosis self-mutation.

            ### 🚀 Quick Highlights
            - **ChatGPT macOS Integration**: Native Swift/SwiftUI interface with glassmorphism, instant model switching, and floating prompt composer.
            - **Deterministic Turn Loop**: Every turn runs as a sub-millisecond atomic frame (`tick()`).
            - **$O(1)$ State Rewind**: Rewind memory facts, transcripts, and virtual files with `/rewind` at any moment.
            - **Full Codex & Nous Models**: Powered by OpenAI Codex OAuth (`gpt-5.6-terra`) and Nous Research (`hermes-3-405b`).

            *Try asking me to inspect files in the workspace, run benchmarks, or execute an autonomous agent workflow!*
            """,
            timestamp: Date(),
            frameIndex: 1,
            durationMs: 42.1,
            model: "gpt-5.6-terra",
            toolCalls: [
                ToolExecution(
                    toolName: "doctor",
                    parameters: ["mode": "full"],
                    output: "All 41 Osmotic Subsystems online. Fast-path latency: 0.12ms. Zero-GC buffer healthy.",
                    status: .completed,
                    durationMs: 4.8,
                    isExpanded: false
                )
            ],
            snapshot: welcomeSnapshot
        )

        let session1 = Session(
            title: "Welcome to LUMI Agent OS",
            messages: [welcomeMessage],
            isPinned: true,
            activeModelId: "gpt-5.6-terra",
            lastFrameIndex: 1
        )

        return [session1]
    }
}
