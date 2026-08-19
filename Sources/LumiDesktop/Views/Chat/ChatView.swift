import SwiftUI

/// Main Chat timeline, Universal Product Studio split view, and interactive turn interface.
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

    public var body: some View {
        HStack(spacing: 0) {
            // Main Chat Column
            VStack(spacing: 0) {
                // Top Navigation Bar
                topNavigationBar

                Divider().opacity(0.3)

                // Chat Timeline
                ZStack {
                    if session.messages.isEmpty {
                        EmptyChatSuggestionsView { starterPrompt in
                            promptText = starterPrompt
                            executePrompt()
                        }
                    } else {
                        messageTimeline
                    }
                }

                // Floating Input Dock with Drag & Drop
                ChatInputDock(
                    promptText: $promptText,
                    reasoningEffort: $reasoningEffort,
                    webSearchEnabled: $webSearchEnabled,
                    attachments: $attachments,
                    isGenerating: bridge.isGenerating,
                    onSend: executePrompt,
                    onStop: {
                        bridge.abortGeneration()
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
                    onClose: {
                        withAnimation(LumiTheme.smoothSpring) {
                            activeArtifact = nil
                        }
                    }
                )
                .transition(.move(edge: .trailing))
            }
        }
    }

    private var topNavigationBar: some View {
        HStack(spacing: 12) {
            // Model Selector Menu
            ModelSelectorMenu(selectedModelId: Binding(
                get: { session.activeModelId },
                set: { newModel in
                    var updated = session
                    updated.activeModelId = newModel
                    onUpdateSession(updated)
                }
            ))

            Spacer()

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
                .padding(.vertical, 8)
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
