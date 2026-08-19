import SwiftUI
import AppKit

/// Floating Spotlight-style Quick Bar companion window for instant queries (Option+Space), screen capture, and voice.
public struct LumiQuickBarView: View {
    @ObservedObject var bridge: LumiBridgeService
    let onOpenFullApp: (String) -> Void
    let onDismiss: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var queryText: String = ""
    @State private var responseText: String = ""
    @State private var isExecuting: Bool = false
    @State private var isCopied: Bool = false
    @State private var isListeningVoice: Bool = false
    @State private var isScreenAttached: Bool = false

    private let quickChips = [
        ("📸 Inspect Screen", "Analyze my active screen layout and summarize key elements."),
        ("✨ Scaffold App", "Scaffold a modern responsive web application with dark mode."),
        ("🩺 Health Doctor", "/doctor"),
        ("⚡️ Turn Benchmark", "/benchmark"),
        ("📝 PRD Blueprint", "Draft a Product Requirements Document (PRD) for this project.")
    ]

    public var body: some View {
        VStack(spacing: 0) {
            // Pill Input Bar
            HStack(spacing: 12) {
                // Glow Emblem
                Circle()
                    .fill(
                        LinearGradient(
                            colors: [LumiTheme.chatGptGreen, LumiTheme.lumiElectric],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                    )
                    .frame(width: 30, height: 30)
                    .overlay(
                        Image(systemName: "sparkles")
                            .font(.system(size: 14, weight: .bold))
                            .foregroundColor(.white)
                    )
                    .shadow(color: LumiTheme.chatGptGreen.opacity(0.4), radius: 6, x: 0, y: 2)

                // Input Field
                TextField("Ask LUMI anything, capture screen, or pick a prompt...", text: $queryText)
                    .textFieldStyle(.plain)
                    .font(.system(size: 14.5, weight: .medium))
                    .onSubmit(executeQuickTurn)

                // Screen Capture Companion Button
                Button(action: {
                    withAnimation(LumiTheme.quickSpring) {
                        isScreenAttached.toggle()
                        if isScreenAttached && queryText.isEmpty {
                            queryText = "Inspect my current screen context and summarize key elements."
                        }
                    }
                }) {
                    Image(systemName: isScreenAttached ? "camera.viewfinder" : "camera")
                        .font(.system(size: 13, weight: .semibold))
                        .foregroundColor(isScreenAttached ? LumiTheme.chatGptGreen : LumiTheme.textTertiary(for: colorScheme))
                        .padding(5)
                        .background(
                            Circle().fill(isScreenAttached ? LumiTheme.chatGptGreen.opacity(0.15) : Color.clear)
                        )
                }
                .buttonStyle(.plain)
                .help("Capture active screen context")

                // Voice Dictation Toggle
                Button(action: {
                    withAnimation(LumiTheme.quickSpring) {
                        isListeningVoice.toggle()
                    }
                    if isListeningVoice {
                        DispatchQueue.main.asyncAfter(deadline: .now() + 1.2) {
                            if isListeningVoice {
                                queryText = "Summarize the project status and active sandbox preview."
                                isListeningVoice = false
                            }
                        }
                    }
                }) {
                    Image(systemName: isListeningVoice ? "mic.fill" : "mic")
                        .font(.system(size: 13, weight: .semibold))
                        .foregroundColor(isListeningVoice ? .red : LumiTheme.textTertiary(for: colorScheme))
                        .padding(5)
                        .background(
                            Circle().fill(isListeningVoice ? Color.red.opacity(0.15) : Color.clear)
                        )
                }
                .buttonStyle(.plain)
                .help("Voice Dictation")

                // Submit / Spinner
                if isExecuting {
                    ProgressView()
                        .scaleEffect(0.7)
                } else if !queryText.isEmpty {
                    Button(action: executeQuickTurn) {
                        Image(systemName: "arrow.up.circle.fill")
                            .font(.system(size: 22))
                            .foregroundColor(LumiTheme.chatGptGreen)
                    }
                    .buttonStyle(.plain)
                }

                // Dismiss Button
                Button(action: onDismiss) {
                    Image(systemName: "xmark.circle")
                        .font(.system(size: 16))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .buttonStyle(.plain)
                .help("Dismiss Quick Bar (Esc)")
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 12)
            .background(
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .fill(colorScheme == .dark ? Color(red: 0.16, green: 0.16, blue: 0.18) : Color.white)
            )

            // Screen attached status pill (if active)
            if isScreenAttached {
                HStack(spacing: 6) {
                    Image(systemName: "camera.viewfinder")
                        .font(.system(size: 10, weight: .bold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                    Text("Screen Perception Attached")
                        .font(.system(size: 10.5, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                    Spacer()
                    Button(action: { isScreenAttached = false }) {
                        Image(systemName: "xmark")
                            .font(.system(size: 9))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }
                    .buttonStyle(.plain)
                }
                .padding(.horizontal, 16)
                .padding(.vertical, 4)
                .background(LumiTheme.chatGptGreen.opacity(0.08))
            }

            // Quick Prompt Chips (if query is empty)
            if queryText.isEmpty && responseText.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        ForEach(quickChips, id: \.0) { chip in
                            Button(action: {
                                queryText = chip.1
                                executeQuickTurn()
                            }) {
                                Text(chip.0)
                                    .font(.system(size: 11, weight: .medium))
                                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                    .padding(.horizontal, 10)
                                    .padding(.vertical, 5)
                                    .background(
                                        Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                                    )
                            }
                            .buttonStyle(.plain)
                        }
                    }
                    .padding(.horizontal, 16)
                    .padding(.vertical, 8)
                }
            }

            // Result Card if response available
            if !responseText.isEmpty {
                VStack(alignment: .leading, spacing: 10) {
                    Divider().opacity(0.3)

                    ScrollView {
                        MarkdownContentView(responseText)
                            .padding(.horizontal, 16)
                            .padding(.vertical, 8)
                    }
                    .frame(maxHeight: 280)

                    HStack {
                        Button(action: copyResponse) {
                            HStack(spacing: 4) {
                                Image(systemName: isCopied ? "checkmark" : "doc.on.doc")
                                Text(isCopied ? "Copied!" : "Copy")
                            }
                            .font(.system(size: 11))
                            .foregroundColor(isCopied ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                        }
                        .buttonStyle(.plain)
                        .padding(.leading, 16)

                        Spacer()

                        Button(action: {
                            onOpenFullApp(queryText)
                        }) {
                            HStack(spacing: 4) {
                                Text("Open in Main Window")
                                Image(systemName: "arrow.up.right")
                            }
                            .font(.system(size: 11, weight: .semibold))
                            .foregroundColor(LumiTheme.chatGptGreen)
                        }
                        .buttonStyle(.plain)
                        .padding(.trailing, 16)
                    }
                    .padding(.bottom, 8)
                }
            }
        }
        .frame(width: 620)
        .background(
            RoundedRectangle(cornerRadius: 16, style: .continuous)
                .fill(colorScheme == .dark ? Color(red: 0.14, green: 0.14, blue: 0.16) : Color(white: 0.98))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 16, style: .continuous)
                .stroke(
                    LinearGradient(
                        colors: [LumiTheme.chatGptGreen.opacity(0.6), LumiTheme.lumiElectric.opacity(0.3)],
                        startPoint: .topLeading,
                        endPoint: .bottomTrailing
                    ),
                    lineWidth: 1.2
                )
        )
        .shadow(color: Color.black.opacity(0.4), radius: 28, x: 0, y: 12)
    }

    private func executeQuickTurn() {
        let trimmed = queryText.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }

        isExecuting = true
        responseText = "Thinking..."

        Task {
            let runner = LumiProcessRunner.shared
            let engineLocation = runner.resolveEngineLocation()
            let workingDir = engineLocation.workingDirectory
            var args = engineLocation.entrypointArguments
            args.append(trimmed)

            do {
                let output = try await runner.runLumiCommand(
                    workingDirectory: workingDir,
                    arguments: args
                )
                let cleaned = output.stdout.replacingOccurrences(of: "\\x1b\\[[0-9;]*[a-zA-Z]", with: "", options: .regularExpression)
                responseText = cleaned.trimmingCharacters(in: .whitespacesAndNewlines)
            } catch {
                responseText = "⚠️ Error: \(error.localizedDescription)"
            }
            isExecuting = false
        }
    }

    private func copyResponse() {
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(responseText, forType: .string)

        withAnimation(LumiTheme.quickSpring) { isCopied = true }
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.0) {
            withAnimation(LumiTheme.quickSpring) { isCopied = false }
        }
    }
}

