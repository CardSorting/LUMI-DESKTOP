import SwiftUI
import AppKit

/// World-class Claude Artifacts-style Chat interface with side-by-side interactive preview and code canvas.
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
    var onNewChat: (() -> Void)? = nil

    @Environment(\.colorScheme) private var colorScheme
    @State private var promptText: String = ""
    @State private var reasoningEffort: String = "medium"
    @State private var webSearchEnabled: Bool = false
    @State private var attachments: [AttachmentItem] = []
    @State private var showAdvancedModelBrowser: Bool = false
    @State private var showLiveVoiceModal: Bool = false

    public var body: some View {
        ZStack {
            if let _ = activeArtifact {
                // Full Window Artifact Canvas View (ChatView is hidden!)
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
                .transition(.opacity)
            } else {
                // Chat Conversation Timeline & Floating Input Dock
                VStack(spacing: 0) {
                    // Top Navigation Bar
                    topNavigationBar

                    Divider().opacity(0.2)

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

                    // Floating Input Dock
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
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .background(LumiTheme.bgPrimary(for: colorScheme))
                .transition(.opacity)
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

    // MARK: - Top Navigation Bar

    private var topNavigationBar: some View {
        HStack(spacing: 12) {
            // Chat Title, Pin & New Chat Button
            HStack(spacing: 8) {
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

                if let onNewChat = onNewChat {
                    Button(action: onNewChat) {
                        HStack(spacing: 4) {
                            Image(systemName: "plus")
                                .font(.system(size: 9, weight: .bold))
                            Text("New Chat")
                                .font(.system(size: 10.5, weight: .semibold))
                        }
                        .foregroundColor(LumiTheme.chatGptGreen)
                        .padding(.horizontal, 7)
                        .padding(.vertical, 3)
                        .background(
                            Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12))
                        )
                    }
                    .buttonStyle(.plain)
                    .help("Create New Chat (⌘N)")
                }
            }

            Spacer()

            // Active Model Pill Selector
            Button(action: { showAdvancedModelBrowser = true }) {
                HStack(spacing: 5) {
                    Circle()
                        .fill(LumiTheme.chatGptGreen)
                        .frame(width: 6, height: 6)
                    Text(session.activeModelId)
                        .font(.system(size: 11, weight: .semibold, design: .monospaced))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    Image(systemName: "chevron.down")
                        .font(.system(size: 8, weight: .bold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .padding(.horizontal, 9)
                .padding(.vertical, 4.5)
                .background(
                    Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                )
                .overlay(
                    Capsule().stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.5)
                )
            }
            .buttonStyle(.plain)

            // Artifact Panel Toggle Button (if artifact exists)
            if let activeProj = sandboxEngine.activeProject {
                Button(action: {
                    withAnimation(LumiTheme.smoothSpring) {
                        if activeArtifact != nil {
                            activeArtifact = nil
                        } else {
                            let code = (try? String(contentsOfFile: "\(activeProj.sandboxDirectory)/index.html", encoding: .utf8)) ?? ""
                            activeArtifact = CanvasArtifact(
                                title: activeProj.name,
                                language: "html",
                                content: code,
                                previewUrl: activeProj.localServerUrl,
                                localServerPort: activeProj.localServerPort
                            )
                        }
                    }
                }) {
                    HStack(spacing: 5) {
                        Image(systemName: "sidebar.right")
                            .font(.system(size: 11))
                        Text(activeArtifact != nil ? "Hide Artifact" : "Show Artifact")
                            .font(.system(size: 11, weight: .semibold))
                    }
                    .foregroundColor(activeArtifact != nil ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                    .padding(.horizontal, 9)
                    .padding(.vertical, 4.5)
                    .background(
                        Capsule().fill(activeArtifact != nil ? LumiTheme.chatGptGreen.opacity(0.12) : (colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                    )
                }
                .buttonStyle(.plain)
                .help("Toggle Side-by-Side Artifact Canvas")
            }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 8)
        .background(.ultraThinMaterial)
    }

    // MARK: - Message Timeline

    private var messageTimeline: some View {
        ScrollViewReader { proxy in
            ScrollView {
                LazyVStack(spacing: 0) {
                    ForEach(Array(session.messages.enumerated()), id: \.offset) { index, msg in
                        ChatMessageRow(
                            message: Binding(
                                get: { session.messages[index] },
                                set: { newMsg in
                                    var updated = session
                                    updated.messages[index] = newMsg
                                    onUpdateSession(updated)
                                }
                            ),
                            onRewind: { snapshot in
                                bridge.rewindToSnapshot(snapshot: snapshot, sessionId: session.id)
                            },
                            onFork: { _ in
                                onForkMessage(msg.content)
                            },
                            onRegenerate: {
                                regenerateLastTurn()
                            },
                            onOpenCanvas: { artifact in
                                withAnimation(LumiTheme.smoothSpring) {
                                    activeArtifact = artifact
                                }
                            },
                            onEditPrompt: { edited in
                                promptText = edited
                                executePrompt()
                            },
                            onSelectPrompt: { suggestion in
                                promptText = suggestion
                                executePrompt()
                            },
                            onOpenLivePreview: {
                                if let proj = sandboxEngine.activeProject {
                                    let code = (try? String(contentsOfFile: "\(proj.sandboxDirectory)/index.html", encoding: .utf8)) ?? ""
                                    withAnimation(LumiTheme.smoothSpring) {
                                        activeArtifact = CanvasArtifact(
                                            title: proj.name,
                                            language: "html",
                                            content: code,
                                            previewUrl: proj.localServerUrl,
                                            localServerPort: proj.localServerPort
                                        )
                                    }
                                }
                            }
                        )
                        .id(msg.id)
                    }

                    Color.clear
                        .frame(height: 1)
                        .id("bottom-anchor")
                }
                .padding(.vertical, 12)
            }
            .onChange(of: session.messages.count) { _, _ in
                withAnimation(LumiTheme.quickSpring) {
                    proxy.scrollTo("bottom-anchor", anchor: .bottom)
                }
            }
        }
    }

    // MARK: - Prompt Execution

    private func executePrompt() {
        let text = promptText.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty else { return }

        promptText = ""
        let sessionId = session.id

        // 1. Immediately scaffold the game and switch to full-window Artifact View!
        let activeProj = sandboxEngine.createProductFromPrompt(text)
        let code = (try? String(contentsOfFile: "\(activeProj.sandboxDirectory)/index.html", encoding: .utf8)) ?? ""
        withAnimation(LumiTheme.smoothSpring) {
            activeArtifact = CanvasArtifact(
                title: activeProj.name,
                language: "html",
                content: code,
                previewUrl: activeProj.localServerUrl,
                localServerPort: activeProj.localServerPort
            )
        }

        // 2. Dispatch turn to bridge for background reasoning and conversation recording
        Task {
            await bridge.sendTurn(
                prompt: text,
                sessionId: sessionId,
                reasoningEffort: reasoningEffort,
                webSearchEnabled: webSearchEnabled
            )

            // Keep artifact in sync with any bridge updates
            if let updatedProj = sandboxEngine.activeProject {
                let updatedCode = (try? String(contentsOfFile: "\(updatedProj.sandboxDirectory)/index.html", encoding: .utf8)) ?? code
                activeArtifact = CanvasArtifact(
                    title: updatedProj.name,
                    language: "html",
                    content: updatedCode,
                    previewUrl: updatedProj.localServerUrl,
                    localServerPort: updatedProj.localServerPort
                )
            }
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
