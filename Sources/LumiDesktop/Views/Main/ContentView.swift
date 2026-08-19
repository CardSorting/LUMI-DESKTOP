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
    @State private var showLiveVoiceRoom: Bool = false
    @State private var isVoiceSessionActive: Bool = false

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
            ZStack(alignment: .top) {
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
                            Button("Create New Conversation", action: createNewChat)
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

                // Persistent Floating Voice Dynamic Island Pill (when Voice active)
                if isVoiceSessionActive {
                    FloatingVoiceIslandPill(
                        isExpandedToFullRoom: $showLiveVoiceRoom,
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
            Button("") { createNewChat() }
                .keyboardShortcut("n", modifiers: .command)
                .opacity(0)
            Button("") { showSettings.toggle() }
                .keyboardShortcut(",", modifiers: .command)
                .opacity(0)
            Button("") { showModelCatalog.toggle() }
                .keyboardShortcut("m", modifiers: .command)
                .opacity(0)
            Button("") {
                showLiveVoiceRoom = true
                isVoiceSessionActive = true
            }
            .keyboardShortcut("v", modifiers: [.command, .shift])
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
            AdvancedModelBrowserModal(
                onClose: { showModelCatalog = false },
                onSelectModel: { modelId in
                    if let current = currentSession {
                        var updated = current
                        updated.activeModelId = modelId
                        storage.updateSession(updated)
                    }
                    showModelCatalog = false
                }
            )
        }
        .sheet(isPresented: $showLiveVoiceRoom) {
            LiveVoiceKaraokeRoomView()
                .frame(width: 580, height: 500)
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
                    } else if cmd == "VOICE_ROOM" || cmd == "/voice" {
                        showSettings = true
                    } else if cmd == "MODELS_CATALOG" || cmd == "/models" {
                        showModelCatalog = true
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
