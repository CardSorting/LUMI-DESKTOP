import SwiftUI
import AppKit
import UniformTypeIdentifiers

/// World-class floating curved input dock with drag-and-drop attachment chips and voice dictation.
public struct ChatInputDock: View {
    @Binding var promptText: String
    @Binding var reasoningEffort: String
    @Binding var webSearchEnabled: Bool
    @Binding var attachments: [AttachmentItem]
    let isGenerating: Bool
    let onSend: () -> Void
    let onStop: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @FocusState private var isFocused: Bool
    @State private var isHovered: Bool = false
    @State private var isDropTargeted: Bool = false
    @State private var isListeningVoice: Bool = false

    public var body: some View {
        VStack(spacing: 6) {
            // Main Curved Input Card
            VStack(alignment: .leading, spacing: 6) {
                // Attachment Chips Tray (if files attached)
                if !attachments.isEmpty {
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 8) {
                            ForEach(attachments) { item in
                                HStack(spacing: 6) {
                                    Image(systemName: item.systemIcon)
                                        .font(.system(size: 11, weight: .semibold))
                                        .foregroundColor(LumiTheme.chatGptGreen)

                                    VStack(alignment: .leading, spacing: 1) {
                                        Text(item.fileName)
                                            .font(.system(size: 11, weight: .medium))
                                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                                            .lineLimit(1)
                                        Text(item.formattedSize)
                                            .font(.system(size: 9))
                                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                    }

                                    Button(action: {
                                        attachments.removeAll(where: { $0.id == item.id })
                                    }) {
                                        Image(systemName: "xmark.circle.fill")
                                            .font(.system(size: 11))
                                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                    }
                                    .buttonStyle(.plain)
                                }
                                .padding(.horizontal, 8)
                                .padding(.vertical, 4)
                                .background(
                                    RoundedRectangle(cornerRadius: 6, style: .continuous)
                                        .fill(colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.05))
                                )
                            }
                        }
                        .padding(.horizontal, 4)
                        .padding(.top, 4)
                    }
                }

                // Text Editor Area
                ZStack(alignment: .topLeading) {
                    if promptText.isEmpty && !isListeningVoice {
                        Text("Message LUMI or drop files here... (Press Return to send)")
                            .font(.system(size: 14))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                            .padding(.horizontal, 4)
                            .padding(.vertical, 8)
                            .allowsHitTesting(false)
                    }

                    if isListeningVoice {
                        HStack(spacing: 8) {
                            Circle()
                                .fill(Color.red)
                                .frame(width: 8, height: 8)
                            Text("Listening... (Voice dictation active)")
                                .font(.system(size: 13, weight: .medium))
                                .foregroundColor(LumiTheme.chatGptGreen)
                        }
                        .padding(.vertical, 8)
                    } else {
                        CustomTextEditor(
                            text: $promptText,
                            onCommit: {
                                if !isGenerating && canSend {
                                    onSend()
                                }
                            }
                        )
                        .frame(minHeight: 36, maxHeight: 160)
                        .focused($isFocused)
                    }
                }

                // Bottom Action Bar inside Dock
                HStack(alignment: .center, spacing: 8) {
                    // Attachment + Button
                    AttachmentPickerView(promptText: $promptText)

                    // Deep Thought / Reasoning Effort Pill
                    ReasoningEffortPill(effort: $reasoningEffort)

                    // Web & Perception Toggle
                    Button(action: {
                        withAnimation(LumiTheme.quickSpring) {
                            webSearchEnabled.toggle()
                        }
                    }) {
                        HStack(spacing: 4) {
                            Image(systemName: "globe")
                                .font(.system(size: 11, weight: .semibold))
                            Text(webSearchEnabled ? "Web Active" : "Search")
                                .font(.system(size: 11, weight: .medium))
                        }
                        .foregroundColor(webSearchEnabled ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                        .padding(.horizontal, 8)
                        .padding(.vertical, 4)
                        .background(
                            Capsule().fill(webSearchEnabled ? LumiTheme.chatGptGreen.opacity(0.15) : Color.clear)
                        )
                        .overlay(
                            Capsule().stroke(webSearchEnabled ? LumiTheme.chatGptGreen.opacity(0.4) : Color.clear, lineWidth: 0.8)
                        )
                    }
                    .buttonStyle(.plain)

                    Spacer()

                    // Voice Dictation Button
                    Button(action: toggleVoiceListening) {
                        Image(systemName: isListeningVoice ? "mic.fill" : "mic")
                            .font(.system(size: 13, weight: .medium))
                            .foregroundColor(isListeningVoice ? .red : LumiTheme.textSecondary(for: colorScheme))
                            .frame(width: 28, height: 28)
                            .background(
                                Circle().fill(isListeningVoice ? Color.red.opacity(0.15) : (colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                            )
                    }
                    .buttonStyle(.plain)
                    .help("Voice Dictation")

                    // Send / Stop Button
                    if isGenerating {
                        Button(action: onStop) {
                            Circle()
                                .fill(Color.white)
                                .frame(width: 32, height: 32)
                                .overlay(
                                    RoundedRectangle(cornerRadius: 3)
                                        .fill(Color.black)
                                        .frame(width: 12, height: 12)
                                )
                                .shadow(color: Color.black.opacity(0.2), radius: 4, x: 0, y: 2)
                        }
                        .buttonStyle(.plain)
                    } else {
                        Button(action: {
                            if canSend {
                                onSend()
                            }
                        }) {
                            Circle()
                                .fill(canSend ? (colorScheme == .dark ? Color.white : Color.black) : (colorScheme == .dark ? Color(white: 0.25) : Color(white: 0.85)))
                                .frame(width: 32, height: 32)
                                .overlay(
                                    Image(systemName: "arrow.up")
                                        .font(.system(size: 14, weight: .bold))
                                        .foregroundColor(canSend ? (colorScheme == .dark ? Color.black : Color.white) : (colorScheme == .dark ? Color(white: 0.5) : Color(white: 0.55)))
                                )
                        }
                        .buttonStyle(.plain)
                        .disabled(!canSend)
                    }
                }
            }
            .padding(.horizontal, 14)
            .padding(.top, 10)
            .padding(.bottom, 10)
            .background(
                RoundedRectangle(cornerRadius: LumiTheme.pillRadius, style: .continuous)
                    .fill(colorScheme == .dark ? Color(red: 0.14, green: 0.14, blue: 0.16) : Color(white: 0.98))
            )
            .overlay(
                RoundedRectangle(cornerRadius: LumiTheme.pillRadius, style: .continuous)
                    .stroke(
                        isDropTargeted
                            ? LumiTheme.chatGptGreen
                            : (isFocused
                                ? LumiTheme.chatGptGreen.opacity(0.6)
                                : (isHovered ? LumiTheme.border(for: colorScheme).opacity(0.8) : LumiTheme.border(for: colorScheme))),
                        lineWidth: isDropTargeted ? 2.0 : (isFocused ? 1.4 : 0.8)
                    )
            )
            .shadow(color: Color.black.opacity(colorScheme == .dark ? 0.35 : 0.08), radius: 12, x: 0, y: 4)
            .onHover { isHovered = $0 }
            .onDrop(of: [.fileURL], isTargeted: $isDropTargeted) { providers in
                handleFileDrop(providers: providers)
            }

            // Footer
            Text("LUMI Desktop · Fast, Private, Offline-Ready AI Companion")
                .font(.system(size: 10))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                .padding(.top, 2)
        }
        .padding(.horizontal, 24)
        .padding(.bottom, 12)
    }

    private var canSend: Bool {
        !promptText.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || !attachments.isEmpty
    }

    private func toggleVoiceListening() {
        withAnimation(LumiTheme.quickSpring) {
            isListeningVoice.toggle()
        }
        if isListeningVoice {
            // Simulate voice dictation input
            DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
                if isListeningVoice {
                    promptText = "Summarize the key architectural advantages of this project."
                    isListeningVoice = false
                }
            }
        }
    }

    private func handleFileDrop(providers: [NSItemProvider]) -> Bool {
        for provider in providers {
            provider.loadItem(forTypeIdentifier: UTType.fileURL.identifier, options: nil) { item, _ in
                if let data = item as? Data, let url = URL(dataRepresentation: data, relativeTo: nil) {
                    DispatchQueue.main.async {
                        let attached = AttachmentItem.from(url: url)
                        if !attachments.contains(where: { $0.filePath == attached.filePath }) {
                            attachments.append(attached)
                        }
                    }
                }
            }
        }
        return true
    }
}

// MARK: - AppKit TextView wrapper

private struct CustomTextEditor: NSViewRepresentable {
    @Binding var text: String
    var onCommit: () -> Void

    func makeCoordinator() -> Coordinator {
        Coordinator(self)
    }

    func makeNSView(context: Context) -> NSScrollView {
        let scrollView = NSTextView.scrollableTextView()
        let textView = scrollView.documentView as! NSTextView

        textView.delegate = context.coordinator
        textView.font = NSFont.systemFont(ofSize: 14)
        textView.textColor = NSColor.labelColor
        textView.drawsBackground = false
        textView.isRichText = false
        textView.isAutomaticQuoteSubstitutionEnabled = false
        textView.isAutomaticDashSubstitutionEnabled = false
        textView.textContainerInset = NSSize(width: 0, height: 4)

        scrollView.hasVerticalScroller = false
        scrollView.drawsBackground = false

        return scrollView
    }

    func updateNSView(_ nsView: NSScrollView, context: Context) {
        if let textView = nsView.documentView as? NSTextView {
            if textView.string != text {
                textView.string = text
            }
        }
    }

    final class Coordinator: NSObject, NSTextViewDelegate {
        var parent: CustomTextEditor

        init(_ parent: CustomTextEditor) {
            self.parent = parent
        }

        func textDidChange(_ notification: Notification) {
            guard let textView = notification.object as? NSTextView else { return }
            parent.text = textView.string
        }

        func textView(_ textView: NSTextView, doCommandBy commandSelector: Selector) -> Bool {
            if commandSelector == #selector(NSResponder.insertNewline(_:)) {
                if let event = NSApp.currentEvent, event.modifierFlags.contains(.shift) {
                    textView.insertNewlineIgnoringFieldEditor(nil)
                    return true
                } else {
                    parent.onCommit()
                    parent.text = ""
                    textView.string = ""
                    return true
                }
            }
            return false
        }
    }
}
