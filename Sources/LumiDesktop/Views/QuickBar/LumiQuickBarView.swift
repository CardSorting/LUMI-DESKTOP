import SwiftUI
import AppKit

/// Floating Spotlight-style Quick Bar companion window for instant queries (Option+Space).
public struct LumiQuickBarView: View {
    @ObservedObject var bridge: LumiBridgeService
    let onOpenFullApp: (String) -> Void
    let onDismiss: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var queryText: String = ""
    @State private var responseText: String = ""
    @State private var isExecuting: Bool = false
    @State private var isCopied: Bool = false

    private let quickChips = [
        ("Summarize", "Summarize the latest changes in the workspace"),
        ("Explain Code", "Explain the architecture of the composition root"),
        ("Health Check", "/doctor"),
        ("Benchmark", "/benchmark")
    ]

    public var body: some View {
        VStack(spacing: 0) {
            // Pill Input Bar
            HStack(spacing: 12) {
                Circle()
                    .fill(
                        LinearGradient(
                            colors: [LumiTheme.chatGptGreen, LumiTheme.lumiElectric],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                    )
                    .frame(width: 28, height: 28)
                    .overlay(
                        Image(systemName: "sparkles")
                            .font(.system(size: 13, weight: .bold))
                            .foregroundColor(.white)
                    )

                TextField("Ask LUMI anything, or choose a prompt below...", text: $queryText)
                    .textFieldStyle(.plain)
                    .font(.system(size: 15))
                    .onSubmit(executeQuickTurn)

                if isExecuting {
                    ProgressView()
                        .scaleEffect(0.7)
                } else if !queryText.isEmpty {
                    Button(action: executeQuickTurn) {
                        Image(systemName: "arrow.up.circle.fill")
                            .font(.system(size: 20))
                            .foregroundColor(LumiTheme.chatGptGreen)
                    }
                    .buttonStyle(.plain)
                }

                Button(action: onDismiss) {
                    Image(systemName: "xmark.circle")
                        .font(.system(size: 16))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 12)
            .background(
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .fill(colorScheme == .dark ? Color(red: 0.16, green: 0.16, blue: 0.18) : Color.white)
            )

            // Quick Prompt Chips (if query is empty)
            if queryText.isEmpty && responseText.isEmpty {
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
                    Spacer()
                }
                .padding(.horizontal, 16)
                .padding(.vertical, 8)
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
        .frame(width: 580)
        .background(
            RoundedRectangle(cornerRadius: 16, style: .continuous)
                .fill(colorScheme == .dark ? Color(red: 0.14, green: 0.14, blue: 0.16) : Color(white: 0.98))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 16, style: .continuous)
                .stroke(LumiTheme.border(for: colorScheme), lineWidth: 1)
        )
        .shadow(color: Color.black.opacity(0.4), radius: 24, x: 0, y: 10)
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
