import SwiftUI
import AppKit
import AVFoundation

/// World-class ChatGPT message row with hover actions, Canvas popouts, and inline prompt editing.
public struct ChatMessageRow: View {
    @Binding var message: ChatMessage
    let onRewind: ((EngineSnapshot) -> Void)?
    let onFork: ((String) -> Void)?
    let onRegenerate: (() -> Void)?
    let onOpenCanvas: ((CanvasArtifact) -> Void)?
    let onEditPrompt: ((String) -> Void)?
    var onSelectPrompt: ((String) -> Void)? = nil
    var onOpenLivePreview: (() -> Void)? = nil

    @Environment(\.colorScheme) private var colorScheme
    @State private var isHovered: Bool = false
    @State private var isCopied: Bool = false
    @State private var feedbackState: Int = 0 // 0 = none, 1 = thumbs up, -1 = thumbs down
    @State private var isEditingInline: Bool = false
    @State private var editedPromptText: String = ""
    @ObservedObject private var speechService = GoogleAudioSpeechService.shared

    private var isCurrentlySpeakingThisMessage: Bool {
        speechService.isSpeaking && speechService.activeMessageId == message.id
    }

    public var body: some View {
        HStack(alignment: .top, spacing: 14) {
            // Avatar
            avatarView

            // Message Bubble & Content
            VStack(alignment: .leading, spacing: 8) {
                // Header (Name + Badges)
                HStack(spacing: 8) {
                    Text(message.role == .user ? "You" : "LUMI")
                        .font(.system(size: 13, weight: .semibold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                    if let model = message.model {
                        Text(model)
                            .font(.system(size: 10, weight: .medium, design: .monospaced))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                            .padding(.horizontal, 6)
                            .padding(.vertical, 2)
                            .background(
                                Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                            )
                    }

                    if let duration = message.durationMs {
                        Text(String(format: "%.1fms", duration))
                            .font(.system(size: 10, weight: .medium, design: .monospaced))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }

                    Spacer()

                    // Action buttons when hovered
                    if isHovered {
                        hoverActionBar
                    }
                }

                // Inline editing if active
                if isEditingInline {
                    VStack(alignment: .leading, spacing: 8) {
                        TextEditor(text: $editedPromptText)
                            .font(.system(size: 13))
                            .frame(minHeight: 60)
                            .padding(6)
                            .background(colorScheme == .dark ? Color.black.opacity(0.3) : Color.white)
                            .cornerRadius(6)

                        HStack {
                            Button("Cancel") { isEditingInline = false }
                            Button("Save & Submit") {
                                isEditingInline = false
                                onEditPrompt?(editedPromptText)
                            }
                            .keyboardShortcut(.defaultAction)
                        }
                    }
                    .padding(8)
                    .background(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))
                    .cornerRadius(8)
                } else {
                    // Collapsible Deep Thought / Reasoning (if present)
                    if let thought = message.reasoningThought, !thought.isEmpty {
                        reasoningBox(thought: thought)
                    }

                    // Primary Markdown Content or Streaming Indicator
                    if message.isStreaming && message.content.isEmpty {
                        HStack(spacing: 8) {
                            ProgressView()
                                .scaleEffect(0.6)
                            Text("Synthesizing game mechanics...")
                                .font(.system(size: 13, weight: .medium))
                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        }
                        .padding(.vertical, 6)
                    } else if !message.content.isEmpty {
                        MarkdownContentView(message.content)
                    }

                    // Claude-Style Interactive Artifact Card
                    if let artifact = resolveArtifact(from: message), let onOpenCanvas = onOpenCanvas {
                        Button(action: { onOpenCanvas(artifact) }) {
                            HStack(spacing: 12) {
                                ZStack {
                                    RoundedRectangle(cornerRadius: 8, style: .continuous)
                                        .fill(LumiTheme.chatGptGreen.opacity(0.18))
                                        .frame(width: 38, height: 38)
                                    Image(systemName: "gamecontroller.fill")
                                        .font(.system(size: 16, weight: .bold))
                                        .foregroundColor(LumiTheme.chatGptGreen)
                                }

                                VStack(alignment: .leading, spacing: 2) {
                                    Text(artifact.title)
                                        .font(.system(size: 13, weight: .bold))
                                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                                    Text("Interactive 60 FPS Game · Click to open Artifacts ➔")
                                        .font(.system(size: 11))
                                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                }

                                Spacer()

                                HStack(spacing: 4) {
                                    Text("Preview & Code")
                                        .font(.system(size: 11, weight: .semibold))
                                        .foregroundColor(LumiTheme.chatGptGreen)
                                    Image(systemName: "chevron.right")
                                        .font(.system(size: 10, weight: .bold))
                                        .foregroundColor(LumiTheme.chatGptGreen)
                                }
                                .padding(.horizontal, 9)
                                .padding(.vertical, 5)
                                .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
                            }
                            .padding(10)
                            .background(
                                RoundedRectangle(cornerRadius: 10, style: .continuous)
                                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
                            )
                            .overlay(
                                RoundedRectangle(cornerRadius: 10, style: .continuous)
                                    .stroke(LumiTheme.chatGptGreen.opacity(0.3), lineWidth: 0.8)
                            )
                        }
                        .buttonStyle(.plain)
                        .padding(.top, 6)
                    }
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .padding(.horizontal, 18)
        .padding(.vertical, 8)
        .background(
            message.role == .user
                ? Color.clear
                : (colorScheme == .dark ? Color.white.opacity(0.02) : Color.black.opacity(0.015))
        )
        .onHover { isHovered = $0 }
    }

    @ViewBuilder
    private var hoverActionBar: some View {
        HStack(spacing: 6) {
            // Text to Speech Read Aloud (Google Web Audio)
            if message.role == .assistant {
                Button(action: toggleSpeech) {
                    HStack(spacing: 3) {
                        if isCurrentlySpeakingThisMessage {
                            HStack(spacing: 1.5) {
                                ForEach(0..<3) { i in
                                    RoundedRectangle(cornerRadius: 1)
                                        .fill(LumiTheme.chatGptGreen)
                                        .frame(width: 2, height: CGFloat(5 + (i % 2 == 0 ? speechService.audioWaveformLevel * 8 : speechService.audioWaveformLevel * 5)))
                                        .animation(.easeInOut(duration: 0.08), value: speechService.audioWaveformLevel)
                                }
                            }
                        }
                        Image(systemName: isCurrentlySpeakingThisMessage ? "speaker.wave.3.fill" : "speaker.wave.2")
                            .font(.system(size: 11))
                            .foregroundColor(isCurrentlySpeakingThisMessage ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                    }
                }
                .buttonStyle(.plain)
                .help(isCurrentlySpeakingThisMessage ? "Stop speaking" : "Read response aloud (Google Web Audio)")
            }

            // Copy Message
            Button(action: copyMessageContent) {
                Image(systemName: isCopied ? "checkmark" : "doc.on.doc")
                    .font(.system(size: 11))
                    .foregroundColor(isCopied ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
            }
            .buttonStyle(.plain)
            .help("Copy Message")

            // Inline Edit for User Messages
            if message.role == .user {
                Button(action: {
                    editedPromptText = message.content
                    isEditingInline = true
                }) {
                    Image(systemName: "pencil")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }
                .buttonStyle(.plain)
                .help("Edit prompt")
            }

            // Regenerate / Retry for Assistant Messages
            if message.role == .assistant, let onRegenerate = onRegenerate {
                Button(action: onRegenerate) {
                    Image(systemName: "arrow.clockwise")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }
                .buttonStyle(.plain)
                .help("Regenerate response")
            }

            // Thumbs Up / Down
            if message.role == .assistant {
                Button(action: { feedbackState = feedbackState == 1 ? 0 : 1 }) {
                    Image(systemName: feedbackState == 1 ? "hand.thumbsup.fill" : "hand.thumbsup")
                        .font(.system(size: 11))
                        .foregroundColor(feedbackState == 1 ? LumiTheme.chatGptGreen : LumiTheme.textTertiary(for: colorScheme))
                }
                .buttonStyle(.plain)

                Button(action: { feedbackState = feedbackState == -1 ? 0 : -1 }) {
                    Image(systemName: feedbackState == -1 ? "hand.thumbsdown.fill" : "hand.thumbsdown")
                        .font(.system(size: 11))
                        .foregroundColor(feedbackState == -1 ? .red : LumiTheme.textTertiary(for: colorScheme))
                }
                .buttonStyle(.plain)
            }

            // Time Travel Undo
            if let snapshot = message.snapshot, let onRewind = onRewind {
                Button(action: { onRewind(snapshot) }) {
                    Image(systemName: "arrow.uturn.backward.circle")
                        .font(.system(size: 12))
                        .foregroundColor(LumiTheme.lumiAmber)
                }
                .buttonStyle(.plain)
                .help("Time Travel to this frame")
            }

            // Branch from here
            if let onFork = onFork {
                Button(action: { onFork(message.id) }) {
                    Image(systemName: "arrow.triangle.branch")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }
                .buttonStyle(.plain)
                .help("Branch conversation from here")
            }
        }
    }

    private func reasoningBox(thought: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Button(action: {
                withAnimation(LumiTheme.quickSpring) {
                    message.isReasoningExpanded.toggle()
                }
            }) {
                HStack(spacing: 6) {
                    Image(systemName: "brain.head.profile")
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundColor(LumiTheme.lumiIndigo)
                    Text(message.isReasoningExpanded ? "Hide Deep Thought Process" : "Thought for a moment")
                        .font(.system(size: 11, weight: .medium))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    Image(systemName: message.isReasoningExpanded ? "chevron.up" : "chevron.down")
                        .font(.system(size: 9))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .padding(.horizontal, 8)
                .padding(.vertical, 4)
                .background(Capsule().fill(LumiTheme.lumiIndigo.opacity(0.12)))
            }
            .buttonStyle(.plain)

            if message.isReasoningExpanded {
                Text(thought)
                    .font(.system(size: 12, design: .monospaced))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    .padding(10)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .appleGlassCard(cornerRadius: 10, isHovered: false)
            }
        }
    }

    @ViewBuilder
    private var avatarView: some View {
        if message.role == .user {
            Circle()
                .fill(LinearGradient(colors: [Color.blue.opacity(0.8), Color.purple.opacity(0.8)], startPoint: .topLeading, endPoint: .bottomTrailing))
                .frame(width: 28, height: 28)
                .overlay(
                    Image(systemName: "person.fill")
                        .font(.system(size: 13, weight: .semibold))
                        .foregroundColor(.white)
                )
        } else {
            Circle()
                .fill(LinearGradient(colors: [LumiTheme.chatGptGreen, LumiTheme.lumiElectric], startPoint: .topLeading, endPoint: .bottomTrailing))
                .frame(width: 28, height: 28)
                .overlay(
                    Image(systemName: "sparkles")
                        .font(.system(size: 13, weight: .bold))
                        .foregroundColor(.white)
                )
                .shadow(color: LumiTheme.chatGptGreen.opacity(0.4), radius: 4, x: 0, y: 1)
        }
    }

    private func copyMessageContent() {
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(message.content, forType: .string)

        withAnimation(LumiTheme.quickSpring) { isCopied = true }
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.0) {
            withAnimation(LumiTheme.quickSpring) { isCopied = false }
        }
    }

    private func resolveArtifact(from msg: ChatMessage) -> CanvasArtifact? {
        if let previewUrl = msg.previewUrl, let proj = UniversalSandboxEngine.shared.allProjects.first(where: { $0.localServerUrl == previewUrl || previewUrl.contains(String($0.localServerPort)) }) {
            let code = (try? String(contentsOfFile: "\(proj.sandboxDirectory)/index.html", encoding: .utf8)) ?? ""
            return CanvasArtifact(
                title: proj.name,
                language: "html",
                content: code,
                previewUrl: proj.localServerUrl,
                localServerPort: proj.localServerPort
            )
        }
        if let proj = UniversalSandboxEngine.shared.activeProject, msg.role == .assistant && !msg.isStreaming && (msg.content.contains("synthesized") || msg.content.contains("game") || msg.content.contains("Pong") || msg.previewUrl != nil) {
            let code = (try? String(contentsOfFile: "\(proj.sandboxDirectory)/index.html", encoding: .utf8)) ?? ""
            return CanvasArtifact(
                title: proj.name,
                language: "html",
                content: code,
                previewUrl: proj.localServerUrl,
                localServerPort: proj.localServerPort
            )
        }
        return extractCodeBlock(from: msg.content)
    }

    private func extractCodeBlock(from text: String) -> CanvasArtifact? {
        guard let startRange = text.range(of: "```") else { return nil }
        let remainder = text[startRange.upperBound...]
        let langLine = remainder.components(separatedBy: .newlines).first ?? ""
        let lang = langLine.trimmingCharacters(in: .whitespaces)

        guard let endRange = remainder.range(of: "```") else { return nil }
        let codeBody = String(remainder[remainder.index(remainder.startIndex, offsetBy: langLine.count)...endRange.lowerBound]).trimmingCharacters(in: .whitespacesAndNewlines)

        if codeBody.count > 20 {
            return CanvasArtifact(
                title: lang.isEmpty ? "Code Snippet" : "\(lang.capitalized) Source",
                language: lang.isEmpty ? "html" : lang,
                content: codeBody
            )
        }
        return nil
    }

    private func toggleSpeech() {
        speechService.toggleSpeech(for: message.content, messageId: message.id)
    }
}
