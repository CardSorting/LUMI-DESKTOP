import SwiftUI

/// Primary navigation and layout coordinator for LUMI Desktop with inline Sidebar views for Chat, Model Providers, Universal Foundry, Voice Room, Settings, and System Doctor.
public struct ContentView: View {
    @StateObject private var storage = SessionStorageService.shared
    @StateObject private var bridge = LumiBridgeService.shared
    @StateObject private var authService = CodexAuthService.shared
    @StateObject private var sandboxEngine = UniversalSandboxEngine.shared
    @StateObject private var goalService = AutonomousGoalKanbanService.shared

    @AppStorage("has_completed_onboarding") private var hasCompletedOnboarding: Bool = false
    @State private var selectedSessionId: String = ""
    @State private var selectedDestination: LumiSidebarDestination = .chat
    @State private var isInspectorOpen: Bool = false
    @State private var isStudioOpen: Bool = false
    @State private var activeArtifact: CanvasArtifact? = nil
    @State private var isArchitectMode: Bool = false
    @State private var selectedPersona: AssistantPersona = .general

    @State private var showCommandPalette: Bool = false
    @State private var showOnboarding: Bool = false
    @State private var isVoiceSessionActive: Bool = false

    public init() {}

    public var body: some View {
        NavigationSplitView {
            SidebarView(
                storage: storage,
                authService: authService,
                selectedSessionId: $selectedSessionId,
                selectedDestination: $selectedDestination,
                isArchitectMode: $isArchitectMode,
                selectedPersona: $selectedPersona,
                onNewChat: createNewChat
            )
        } detail: {
            ZStack(alignment: .top) {
                // Inline Main Content Router
                detailContent
                    .frame(maxWidth: .infinity, maxHeight: .infinity)

                // Persistent Floating Voice Dynamic Island Pill (when Voice active)
                if isVoiceSessionActive && selectedDestination != .voiceRoom {
                    FloatingVoiceIslandPill(
                        isExpandedToFullRoom: Binding(
                            get: { selectedDestination == .voiceRoom },
                            set: { if $0 { selectedDestination = .voiceRoom } }
                        ),
                        isVoiceSessionActive: $isVoiceSessionActive
                    )
                    .padding(.top, 10)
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

            NpmEngineSyncService.shared.autoCheckOnLaunch()
        }
        // Keyboard Shortcuts
        .overlay {
            Button("") { showCommandPalette.toggle() }
                .keyboardShortcut("k", modifiers: .command)
                .opacity(0)
            Button("") {
                createNewChat()
                selectedDestination = .chat
            }
            .keyboardShortcut("n", modifiers: .command)
            .opacity(0)
            Button("") {
                selectedDestination = (selectedDestination == .settings ? .chat : .settings)
            }
            .keyboardShortcut(",", modifiers: .command)
            .opacity(0)
            Button("") {
                selectedDestination = (selectedDestination == .modelProviders ? .chat : .modelProviders)
            }
            .keyboardShortcut("m", modifiers: .command)
            .opacity(0)
            Button("") {
                selectedDestination = (selectedDestination == .voiceRoom ? .chat : .voiceRoom)
                isVoiceSessionActive = true
            }
            .keyboardShortcut("v", modifiers: [.command, .shift])
            .opacity(0)
            Button("") {
                selectedDestination = (selectedDestination == .projectsGallery ? .chat : .projectsGallery)
            }
            .keyboardShortcut("p", modifiers: [.command, .shift])
            .opacity(0)
        }
        // Onboarding Modal
        .sheet(isPresented: $showOnboarding) {
            OnboardingWizardView { persona in
                selectedPersona = persona
                hasCompletedOnboarding = true
                showOnboarding = false
            }
        }
        // Global Command Palette
        .sheet(isPresented: $showCommandPalette) {
            CommandPaletteView(
                onSelectCommand: { cmd in
                    if cmd == "NEW_CHAT" {
                        createNewChat()
                        selectedDestination = .chat
                    } else if cmd == "PROJECTS_GALLERY" {
                        selectedDestination = .projectsGallery
                    } else if cmd == "VOICE_ROOM" || cmd == "/voice" {
                        selectedDestination = .voiceRoom
                    } else if cmd == "MODELS_CATALOG" || cmd == "/models" {
                        selectedDestination = .modelProviders
                    } else if let curr = currentSession {
                        selectedDestination = .chat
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

    // MARK: - Detail Content Router (Inline Pages)

    @ViewBuilder
    private var detailContent: some View {
        switch selectedDestination {
        case .chat:
            chatMainView

        case .modelProviders:
            ProviderModelGridSettingsView()
                .frame(maxWidth: .infinity, maxHeight: .infinity)

        case .projectsGallery:
            ProjectGridPaginationView(
                sandboxEngine: sandboxEngine,
                onSelectProject: { _ in
                    isStudioOpen = true
                    selectedDestination = .chat
                },
                onClose: {
                    selectedDestination = .chat
                }
            )
            .frame(maxWidth: .infinity, maxHeight: .infinity)

        case .voiceRoom:
            LiveVoiceKaraokeRoomView()
                .frame(maxWidth: .infinity, maxHeight: .infinity)

        case .settings:
            SettingsView(
                authService: authService,
                onClose: {
                    selectedDestination = .chat
                }
            )
            .frame(maxWidth: .infinity, maxHeight: .infinity)

        case .doctor:
            DoctorModalView(
                onClose: {
                    selectedDestination = .chat
                }
            )
            .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
    }

    // MARK: - Chat Main View

    private var chatMainView: some View {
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
                    onForkMessage: { prompt in
                        createNewChat()
                        selectedDestination = .chat
                        if let newS = storage.sessions.first {
                            Task {
                                await bridge.sendTurn(prompt: prompt, sessionId: newS.id)
                            }
                        }
                    },
                    onUpdateSession: { updated in
                        storage.updateSession(updated)
                    }
                )
            } else {
                VStack(spacing: 12) {
                    Text("Welcome to LUMI Desktop")
                        .font(.title2)
                        .fontWeight(.bold)
                    Button("Create New Conversation", action: {
                        createNewChat()
                        selectedDestination = .chat
                    })
                    .buttonStyle(.borderedProminent)
                }
            }

            // Side-by-Side Autonomous Kanban Goal Graph (if architect mode open)
            if isArchitectMode {
                Divider().opacity(0.3)
                AutonomousKanbanView(
                    goalService: goalService
                )
                .transition(.move(edge: .trailing))
            }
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
