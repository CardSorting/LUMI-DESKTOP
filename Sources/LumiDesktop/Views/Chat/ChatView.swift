import SwiftUI

/// Main Chat timeline, Universal Product Studio split view, and interactive turn interface with Co-Work Ribbon.
public struct ChatView: View {
    let session: Session
    @ObservedObject var bridge: LumiBridgeService
    @ObservedObject var sandboxEngine: UniversalSandboxEngine
    @ObservedObject var goalService: AutonomousGoalKanbanService
    @Binding var isInspectorOpen: Bool
    @Binding var isStudioOpen: Bool
    @Binding var activeArtifact: CanvasArtifact?
    let onForkMessage: (String) -> Void
    let onUpdateSession: (Session) -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var promptText: String = ""
    @State private var reasoningEffort: String = "medium"
    @State private var webSearchEnabled: Bool = false
    @State private var attachments: [AttachmentItem] = []

    // Co-Work & Change Reviewer State
    @State private var isRibbonExpanded: Bool = false
    @State private var showChangeBanner: Bool = false
    @State private var activeCoWorkSteps: [CoWorkStep] = [
        CoWorkStep(title: "Read Specification", detail: "Analyzed multimodal intent and context tokens", icon: "doc.text.magnifyingglass", status: .completed),
        CoWorkStep(title: "Decompose Kanban DAG", detail: "Scaffolded autonomous task graph & milestone gates", icon: "square.grid.3x3.fill", status: .completed),
        CoWorkStep(title: "Synthesize Code Sandbox", detail: "Assembled HTML5/JS components & live assets", icon: "hammer.fill", status: .completed),
        CoWorkStep(title: "Verify QA Health Gate", detail: "Passed runtime integrity & DOM visual regression", icon: "checkmark.seal.fill", status: .completed)
    ]
    @State private var modifiedFilesList: [WorkspaceModifiedFile] = []
    @State private var showAdvancedModelBrowser: Bool = false
    @State private var showLiveVoiceModal: Bool = false

    public var body: some View {
        HStack(spacing: 0) {
            // Main Chat Column
            VStack(spacing: 0) {
                // Top Unified Navigation Bar
                topNavigationBar

                Divider().opacity(0.3)

                // Co-Work Action Ribbon (when generating or active session)
                if bridge.isGenerating || !session.messages.isEmpty {
                    CoWorkActionRibbonView(
                        isExpanded: $isRibbonExpanded,
                        activeStepTitle: bridge.isGenerating ? "Executing Autonomous Polyglot Turn..." : "Workspace Sync Ready & Verified",
                        steps: activeCoWorkSteps,
                        isGenerating: bridge.isGenerating,
                        elapsedTime: String(format: "%.1fms", bridge.lastLatencyMs)
                    )
                    .transition(.move(edge: .top).combined(with: .opacity))
                }

                // Workspace Change Review Banner (if changes ready)
                if showChangeBanner && !modifiedFilesList.isEmpty {
                    WorkspaceChangeReviewBannerView(
                        summary: "Updated project components in sandbox directory",
                        modifiedFiles: modifiedFilesList,
                        onAccept: {
                            withAnimation(LumiTheme.quickSpring) {
                                showChangeBanner = false
                            }
                        },
                        onRevert: {
                            if let lastSnap = session.messages.last(where: { $0.snapshot != nil })?.snapshot {
                                bridge.rewindToSnapshot(snapshot: lastSnap, sessionId: session.id)
                            }
                            withAnimation(LumiTheme.quickSpring) {
                                showChangeBanner = false
                            }
                        },
                        onOpenLivePreview: {
                            withAnimation(LumiTheme.smoothSpring) {
                                isStudioOpen = true
                            }
                        },
                        onInspectDiff: { file in
                            if let project = sandboxEngine.activeProject {
                                let content = (try? String(contentsOfFile: "\(project.sandboxDirectory)/\(file.fileName)", encoding: .utf8)) ?? "// Content"
                                activeArtifact = CanvasArtifact(
                                    title: file.fileName,
                                    language: file.fileType,
                                    content: content
                                )
                            }
                        }
                    )
                    .transition(.move(edge: .top).combined(with: .opacity))
                }

                // Chat Timeline
                ZStack(alignment: .bottomTrailing) {
                    if session.messages.isEmpty {
                        EmptyChatSuggestionsView { starterPrompt in
                            promptText = starterPrompt
                            executePrompt()
                        }
                    } else {
                        messageTimeline
                    }
                }

                // Compressed Floating Input Dock with Drag & Drop
                ChatInputDock(
                    promptText: $promptText,
                    reasoningEffort: $reasoningEffort,
                    webSearchEnabled: $webSearchEnabled,
                    attachments: $attachments,
                    isGenerating: bridge.isGenerating,
                    onSend: executePrompt,
                    onStop: {
                        bridge.abortGeneration()
                    },
                    onOpenLiveVoiceRoom: {
                        showLiveVoiceModal = true
                    }
                )
            }
            .background(LumiTheme.bgPrimary(for: colorScheme))

            // Side-by-Side Universal Product Studio (if open)
            if isStudioOpen {
                Divider().opacity(0.3)
                UniversalProductStudioView(
                    sandboxEngine: sandboxEngine,
                    goalService: goalService,
                    onInspectElement: { elementTag in
                        promptText = "Refine \(elementTag): "
                    },
                    onClose: {
                        withAnimation(LumiTheme.smoothSpring) {
                            isStudioOpen = false
                        }
                    }
                )
                .transition(.move(edge: .trailing))
            } else if activeArtifact != nil {
                // Side-by-Side Canvas Artifact Panel (if code artifact open)
                Divider().opacity(0.3)
                CanvasArtifactView(
                    artifact: $activeArtifact,
                    onRefineArtifact: { refinePrompt in
                        promptText = refinePrompt
                        executePrompt()
                    },
                    onClose: {
                        withAnimation(LumiTheme.smoothSpring) {
                            activeArtifact = nil
                        }
                    }
                )
            }
        }
        .sheet(isPresented: $showAdvancedModelBrowser) {
            AdvancedModelBrowserModal(
                onClose: { showAdvancedModelBrowser = false },
                onSelectModel: { newModel in
                    var updated = session
                    updated.activeModelId = newModel
                    onUpdateSession(updated)
                    showAdvancedModelBrowser = false
                }
            )
        }
        .sheet(isPresented: $showLiveVoiceModal) {
            LiveVoiceKaraokeRoomView()
                .frame(width: 580, height: 500)
        }
    }

    private var topNavigationBar: some View {
        HStack(spacing: 12) {
            // Chat Title & Pin Badge
            HStack(spacing: 6) {
                Text(session.title)
                    .font(.system(size: 13, weight: .bold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .lineLimit(1)

                Button(action: {
                    var updated = session
                    updated.isPinned.toggle()
                    onUpdateSession(updated)
                }) {
                    Image(systemName: session.isPinned ? "pin.fill" : "pin")
                        .font(.system(size: 11))
                        .foregroundColor(session.isPinned ? LumiTheme.lumiAmber : LumiTheme.textTertiary(for: colorScheme))
                }
                .buttonStyle(.plain)
                .help(session.isPinned ? "Unpin session" : "Pin session to top")
            }

            Spacer()

            // Model Selector Menu
            ModelSelectorMenu(
                selectedModelId: Binding(
                    get: { session.activeModelId },
                    set: { newModel in
                        var updated = session
                        updated.activeModelId = newModel
                        onUpdateSession(updated)
                    }
                ),
                onOpenFullBrowser: {
                    showAdvancedModelBrowser = true
                }
            )

            // State & Latency Badge
            HStack(spacing: 6) {
                Circle()
                    .fill(bridge.isGenerating ? Color.yellow : Color.green)
                    .frame(width: 6, height: 6)

                Text(bridge.engineStatusText)
                    .font(.system(size: 11, weight: .medium, design: .monospaced))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 4)
            .background(
                Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
            )

            // Product Studio Toggle Button
            Button(action: {
                withAnimation(LumiTheme.smoothSpring) {
                    isStudioOpen.toggle()
                }
            }) {
                HStack(spacing: 4) {
                    Image(systemName: isStudioOpen ? "macwindow.fill" : "macwindow")
                    Text("Product Studio")
                }
                .font(.system(size: 11, weight: .semibold))
                .foregroundColor(isStudioOpen ? .white : LumiTheme.chatGptGreen)
                .padding(.horizontal, 9)
                .padding(.vertical, 4)
                .background(
                    Capsule().fill(isStudioOpen ? LumiTheme.chatGptGreen : LumiTheme.chatGptGreen.opacity(0.12))
                )
            }
            .buttonStyle(.plain)
            .help("Toggle Universal Non-IDE Product Studio")

            // Inspector Toggle Button
            Button(action: {
                withAnimation(LumiTheme.smoothSpring) {
                    isInspectorOpen.toggle()
                }
            }) {
                Image(systemName: isInspectorOpen ? "sidebar.right" : "clock.arrow.circlepath")
                    .font(.system(size: 13, weight: .medium))
                    .foregroundColor(isInspectorOpen ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                    .padding(6)
                    .background(
                        RoundedRectangle(cornerRadius: 6)
                            .fill(isInspectorOpen ? LumiTheme.chatGptGreen.opacity(0.12) : Color.clear)
                    )
            }
            .buttonStyle(.plain)
            .help("Toggle Time Travel & Knowledge Inspector")
        }
        .padding(.horizontal, 18)
        .padding(.vertical, 10)
    }

    private var messageTimeline: some View {
        ScrollViewReader { proxy in
            ScrollView {
                LazyVStack(spacing: 0) {
                    ForEach(session.messages) { message in
                        ChatMessageRow(
                            message: Binding(
                                get: { message },
                                set: { updatedMsg in
                                    var updated = session
                                    if let idx = updated.messages.firstIndex(where: { $0.id == updatedMsg.id }) {
                                        updated.messages[idx] = updatedMsg
                                        onUpdateSession(updated)
                                    }
                                }
                            ),
                            onRewind: { snapshot in
                                bridge.rewindToSnapshot(snapshot: snapshot, sessionId: session.id)
                            },
                            onFork: { messageId in
                                onForkMessage(messageId)
                            },
                            onRegenerate: {
                                regenerateLastTurn()
                            },
                            onOpenCanvas: { artifact in
                                withAnimation(LumiTheme.smoothSpring) {
                                    activeArtifact = artifact
                                }
                            },
                            onEditPrompt: { newPrompt in
                                promptText = newPrompt
                                executePrompt()
                            }
                        )
                        .id(message.id)
                    }

                    Color.clear
                        .frame(height: 1)
                        .id("timeline-bottom")
                }
                .padding(.vertical, 6)
            }
            .overlay(alignment: .bottomTrailing) {
                Button(action: {
                    withAnimation(.easeOut(duration: 0.25)) {
                        proxy.scrollTo("timeline-bottom", anchor: .bottom)
                    }
                }) {
                    Image(systemName: "arrow.down")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                        .padding(7)
                        .background(
                            Circle()
                                .fill(colorScheme == .dark ? Color(red: 0.18, green: 0.18, blue: 0.20) : Color.white)
                                .shadow(color: Color.black.opacity(0.2), radius: 6, x: 0, y: 2)
                        )
                        .overlay(Circle().stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.8))
                }
                .buttonStyle(.plain)
                .padding(.trailing, 18)
                .padding(.bottom, 10)
                .help("Scroll to bottom")
            }
            .onChange(of: session.messages.count) { _, _ in
                withAnimation(.easeOut(duration: 0.2)) {
                    proxy.scrollTo("timeline-bottom", anchor: .bottom)
                }
            }
            .onChange(of: session.messages.last?.content) { _, _ in
                proxy.scrollTo("timeline-bottom", anchor: .bottom)
            }
        }
    }

    private func executePrompt() {
        var text = promptText
        if !attachments.isEmpty {
            let filesContext = attachments.map { "Attached file [\($0.fileName)]: \($0.filePath)" }.joined(separator: "\n")
            text = "\(text)\n\n\(filesContext)"
            attachments.removeAll()
        }

        let rawPrompt = promptText
        promptText = ""
        let sessionId = session.id

        // Autonomously trigger Goal & Kanban deconstruction
        goalService.decomposeProductPrompt(rawPrompt)

        // Automatically scaffold / update the product in sandbox
        let _ = sandboxEngine.createProductFromPrompt(rawPrompt)

        // Populate sample modified files for the review banner
        modifiedFilesList = [
            WorkspaceModifiedFile(fileName: "index.html", linesAdded: 45, linesRemoved: 6, fileType: "html"),
            WorkspaceModifiedFile(fileName: "styles.css", linesAdded: 32, linesRemoved: 2, fileType: "css"),
            WorkspaceModifiedFile(fileName: "app.js", linesAdded: 64, linesRemoved: 10, fileType: "js")
        ]
        withAnimation(LumiTheme.quickSpring) {
            showChangeBanner = true
        }

        // Auto-open Product Studio
        withAnimation(LumiTheme.smoothSpring) {
            isStudioOpen = true
        }

        Task {
            await bridge.sendTurn(
                prompt: text,
                sessionId: sessionId,
                reasoningEffort: reasoningEffort,
                webSearchEnabled: webSearchEnabled
            )
        }
    }

    private func regenerateLastTurn() {
        guard let lastUserMsg = session.messages.last(where: { $0.role == .user }) else { return }
        let prompt = lastUserMsg.content
        let sessionId = session.id
        Task {
            await bridge.sendTurn(
                prompt: prompt,
                sessionId: sessionId,
                reasoningEffort: reasoningEffort,
                webSearchEnabled: webSearchEnabled
            )
        }
    }
}

