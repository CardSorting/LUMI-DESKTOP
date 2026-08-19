import SwiftUI

/// Primary navigation and layout coordinator for LUMI Desktop with Universal Product Studio and Goal/Kanban Engine.
public struct ContentView: View {
    @StateObject private var storage = SessionStorageService.shared
    @StateObject private var bridge = LumiBridgeService.shared
    @StateObject private var authService = CodexAuthService.shared
    @StateObject private var sandboxEngine = UniversalSandboxEngine.shared
    @StateObject private var goalService = AutonomousGoalKanbanService.shared

    @AppStorage("has_completed_onboarding") private var hasCompletedOnboarding: Bool = false
    @State private var selectedSessionId: String = ""
    @State private var isInspectorOpen: Bool = false
    @State private var isStudioOpen: Bool = false
    @State private var activeArtifact: CanvasArtifact? = nil
    @State private var isArchitectMode: Bool = false
    @State private var selectedPersona: AssistantPersona = .general

    @State private var showSettings: Bool = false
    @State private var showDoctor: Bool = false
    @State private var showCommandPalette: Bool = false
    @State private var showModelCatalog: Bool = false
    @State private var showOnboarding: Bool = false
    @State private var showProjectsGallery: Bool = false

    public init() {}

    public var body: some View {
        NavigationSplitView {
            SidebarView(
                storage: storage,
                authService: authService,
                selectedSessionId: $selectedSessionId,
                isArchitectMode: $isArchitectMode,
                selectedPersona: $selectedPersona,
                onNewChat: createNewChat,
                onOpenSettings: { showSettings = true },
                onOpenDoctor: { showDoctor = true },
                onOpenModelCatalog: { showModelCatalog = true },
                onOpenProjectsGallery: { showProjectsGallery = true }
            )
        } detail: {
            HStack(spacing: 0) {
                if let current = currentSession {
                    ChatView(
                        session: current,
                        bridge: bridge,
                        sandboxEngine: sandboxEngine,
                        goalService: goalService,
                        isInspectorOpen: $isInspectorOpen,
                        isStudioOpen: $isStudioOpen,
                        activeArtifact: $activeArtifact,
                        onForkMessage: { messageId in
                            let forked = storage.forkSession(from: current, at: messageId)
                            selectedSessionId = forked.id
                        },
                        onUpdateSession: { updated in
                            storage.updateSession(updated)
                        }
                    )
                } else {
                    Text("Select or create a chat to begin")
                        .foregroundColor(Color.gray)
                }

                if isInspectorOpen, let current = currentSession {
                    Divider().opacity(0.3)
                    SnapshotInspectorView(
                        bridge: bridge,
                        sessionId: current.id,
                        onClose: {
                            withAnimation(LumiTheme.smoothSpring) {
                                isInspectorOpen = false
                            }
                        }
                    )
                    .transition(.move(edge: .trailing))
                }
            }
        }
        .onAppear {
            if let first = storage.sessions.first {
                selectedSessionId = first.id
            } else {
                let created = storage.createNewSession()
                selectedSessionId = created.id
            }

            if !hasCompletedOnboarding {
                showOnboarding = true
            }
        }
        // Keyboard Shortcuts
        .overlay {
            Button("") { showCommandPalette.toggle() }
                .keyboardShortcut("k", modifiers: .command)
                .opacity(0)
            Button("") { createNewChat() }
                .keyboardShortcut("n", modifiers: .command)
                .opacity(0)
            Button("") { showSettings.toggle() }
                .keyboardShortcut(",", modifiers: .command)
                .opacity(0)
            Button("") { showProjectsGallery.toggle() }
                .keyboardShortcut("p", modifiers: [.command, .shift])
                .opacity(0)
        }
        // Modal Overlays
        .sheet(isPresented: $showOnboarding) {
            OnboardingWizardView { persona in
                selectedPersona = persona
                hasCompletedOnboarding = true
                showOnboarding = false
            }
        }
        .sheet(isPresented: $showSettings) {
            SettingsView(authService: authService, onClose: { showSettings = false })
        }
        .sheet(isPresented: $showDoctor) {
            DoctorModalView(onClose: { showDoctor = false })
        }
        .sheet(isPresented: $showModelCatalog) {
            ModelCatalogModalView(onClose: { showModelCatalog = false })
        }
        .sheet(isPresented: $showProjectsGallery) {
            ProjectGridPaginationView(
                sandboxEngine: sandboxEngine,
                onSelectProject: { _ in
                    showProjectsGallery = false
                    isStudioOpen = true
                },
                onClose: { showProjectsGallery = false }
            )
        }
        .sheet(isPresented: $showCommandPalette) {
            CommandPaletteView(
                onSelectCommand: { cmd in
                    if cmd == "NEW_CHAT" {
                        createNewChat()
                    } else if cmd == "PROJECTS_GALLERY" {
                        showProjectsGallery = true
                    } else if let curr = currentSession {
                        let id = curr.id
                        Task {
                            await bridge.sendTurn(prompt: cmd, sessionId: id)
                        }
                    }
                },
                onClose: { showCommandPalette = false }
            )
        }
    }

    private var currentSession: Session? {
        storage.sessions.first(where: { $0.id == selectedSessionId })
    }

    private func createNewChat() {
        let newSession = storage.createNewSession()
        selectedSessionId = newSession.id
    }
}
