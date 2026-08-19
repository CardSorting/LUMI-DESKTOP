import SwiftUI
import AppKit
import UniformTypeIdentifiers

/// World-class ultra-compressed floating input dock (ChatGPT macOS / Claude style) with fluid auto-expansion.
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
    @State private var isScreenCaptured: Bool = false

    private var isMultiLine: Bool {
        promptText.contains("\n") || promptText.count > 60 || !attachments.isEmpty
    }

    public var body: some View {
        VStack(spacing: 0) {
            // Main Ultra-Compressed Dock Container
            VStack(alignment: .leading, spacing: 4) {
                // Attachments Tray (if present)
                if !attachments.isEmpty {
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 6) {
                            ForEach(attachments) { item in
                                HStack(spacing: 4) {
                                    Image(systemName: item.systemIcon)
                                        .font(.system(size: 10, weight: .semibold))
                                        .foregroundColor(LumiTheme.chatGptGreen)

                                    Text(item.fileName)
                                        .font(.system(size: 10.5, weight: .medium))
                                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                                        .lineLimit(1)

                                    Button(action: {
                                        attachments.removeAll(where: { $0.id == item.id })
                                    }) {
                                        Image(systemName: "xmark.circle.fill")
                                            .font(.system(size: 10))
                                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                    }
                                    .buttonStyle(.plain)
                                }
                                .padding(.horizontal, 6)
                                .padding(.vertical, 2.5)
                                .background(
                                    RoundedRectangle(cornerRadius: 5, style: .continuous)
                                        .fill(colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.05))
                                )
                            }
                        }
                        .padding(.horizontal, 2)
                        .padding(.top, 2)
                    }
                }

                // If Multi-Line: Stacked layout; If Single-Line: Sleek inline horizontal bar
                if isMultiLine {
                    // Multi-line editor
                    ZStack(alignment: .topLeading) {
                        if promptText.isEmpty && !isListeningVoice {
                            Text("Message LUMI... (Return to send, Shift+Return for newline)")
                                .font(.system(size: 13))
                                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                .padding(.horizontal, 2)
                                .padding(.vertical, 4)
                                .allowsHitTesting(false)
                        }

                        CustomTextEditor(
                            text: $promptText,
                            onCommit: {
                                if !isGenerating && canSend {
                                    onSend()
                                }
                            }
                        )
                        .frame(minHeight: 36, maxHeight: 130)
                        .focused($isFocused)
                    }

                    // Multi-line bottom action toolbar
                    HStack(spacing: 5) {
                        attachmentAndScreenMenu
                        ReasoningEffortPill(effort: $reasoningEffort)
                        webSearchTogglePill
                        Spacer()
                        voiceMicButton
                        sendStopButton
                    }
                } else {
                    // Single-line ultra-compressed horizontal command bar
                    HStack(alignment: .center, spacing: 6) {
                        attachmentAndScreenMenu

                        // Inline text field
                        ZStack(alignment: .leading) {
                            if promptText.isEmpty && !isListeningVoice {
                                Text("Ask LUMI anything, drop files, or paste code...")
                                    .font(.system(size: 13))
                                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                    .allowsHitTesting(false)
                            }

                            if isListeningVoice {
                                HStack(spacing: 5) {
                                    Circle().fill(Color.red).frame(width: 6, height: 6)
                                    Text("Listening... (Voice dictation)")
                                        .font(.system(size: 12, weight: .medium))
                                        .foregroundColor(LumiTheme.chatGptGreen)
                                }
                            } else {
                                CustomTextEditor(
                                    text: $promptText,
                                    onCommit: {
                                        if !isGenerating && canSend {
                                            onSend()
                                        }
                                    }
                                )
                                .frame(height: 22)
                                .focused($isFocused)
                            }
                        }

                        // Right-aligned tools
                        ReasoningEffortPill(effort: $reasoningEffort)
                        webSearchTogglePill
                        voiceMicButton
                        sendStopButton
                    }
                }
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 5)
            .background(
                RoundedRectangle(cornerRadius: 13, style: .continuous)
                    .fill(colorScheme == .dark ? Color(red: 0.13, green: 0.13, blue: 0.15) : Color(white: 0.98))
            )
            .overlay(
                RoundedRectangle(cornerRadius: 13, style: .continuous)
                    .stroke(
                        isDropTargeted
                            ? LumiTheme.chatGptGreen
                            : (isFocused
                                ? LumiTheme.chatGptGreen.opacity(0.65)
                                : (isHovered ? LumiTheme.border(for: colorScheme).opacity(0.8) : LumiTheme.border(for: colorScheme))),
                        lineWidth: isDropTargeted ? 1.5 : (isFocused ? 1.2 : 0.7)
                    )
            )
            .shadow(color: Color.black.opacity(colorScheme == .dark ? 0.35 : 0.06), radius: 8, x: 0, y: 2)
            .onHover { isHovered = $0 }
            .onDrop(of: [.fileURL], isTargeted: $isDropTargeted) { providers in
                handleFileDrop(providers: providers)
            }
        }
        .padding(.horizontal, 14)
        .padding(.bottom, 6)
    }

    private var attachmentAndScreenMenu: some View {
        Menu {
            Button(action: openFilePicker) {
                Label("Attach File / Image...", systemImage: "doc.badge.plus")
            }
            Button(action: captureScreenSnapshot) {
                Label("Capture Screen Context", systemImage: "camera.viewfinder")
            }
        } label: {
            Image(systemName: isScreenCaptured ? "checkmark.circle.fill" : "plus")
                .font(.system(size: 11, weight: .bold))
                .foregroundColor(isScreenCaptured ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                .frame(width: 22, height: 22)
                .background(
                    Circle().fill(isScreenCaptured ? LumiTheme.chatGptGreen.opacity(0.15) : (colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                )
        }
        .menuStyle(.borderlessButton)
        .fixedSize()
    }

    private var webSearchTogglePill: some View {
        Button(action: {
            withAnimation(LumiTheme.quickSpring) {
                webSearchEnabled.toggle()
            }
        }) {
            Image(systemName: "globe")
                .font(.system(size: 10, weight: .semibold))
                .foregroundColor(webSearchEnabled ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                .frame(width: 22, height: 22)
                .background(
                    Circle().fill(webSearchEnabled ? LumiTheme.chatGptGreen.opacity(0.15) : (colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.03)))
                )
        }
        .buttonStyle(.plain)
        .help(webSearchEnabled ? "Web Search Active" : "Enable Web Search")
    }

    private var voiceMicButton: some View {
        Button(action: toggleVoiceListening) {
            Image(systemName: isListeningVoice ? "mic.fill" : "mic")
                .font(.system(size: 10.5, weight: .medium))
                .foregroundColor(isListeningVoice ? .red : LumiTheme.textSecondary(for: colorScheme))
                .frame(width: 22, height: 22)
                .background(
                    Circle().fill(isListeningVoice ? Color.red.opacity(0.15) : (colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.03)))
                )
        }
        .buttonStyle(.plain)
        .help("Voice Dictation")
    }

    private var sendStopButton: some View {
        Group {
            if isGenerating {
                Button(action: onStop) {
                    Circle()
                        .fill(Color.white)
                        .frame(width: 24, height: 24)
                        .overlay(
                            RoundedRectangle(cornerRadius: 2)
                                .fill(Color.black)
                                .frame(width: 8, height: 8)
                        )
                        .shadow(color: Color.black.opacity(0.2), radius: 2, x: 0, y: 1)
                }
                .buttonStyle(.plain)
            } else {
                Button(action: {
                    if canSend {
                        onSend()
                    }
                }) {
                    Circle()
                        .fill(canSend ? (colorScheme == .dark ? Color.white : Color.black) : (colorScheme == .dark ? Color(white: 0.22) : Color(white: 0.88)))
                        .frame(width: 24, height: 24)
                        .overlay(
                            Image(systemName: "arrow.up")
                                .font(.system(size: 11, weight: .bold))
                                .foregroundColor(canSend ? (colorScheme == .dark ? Color.black : Color.white) : (colorScheme == .dark ? Color(white: 0.45) : Color(white: 0.55)))
                        )
                }
                .buttonStyle(.plain)
                .disabled(!canSend)
            }
        }
    }

    private func openFilePicker() {
        let openPanel = NSOpenPanel()
        openPanel.allowsMultipleSelection = true
        openPanel.canChooseDirectories = false
        openPanel.canChooseFiles = true
        if openPanel.runModal() == .OK {
            for url in openPanel.urls {
                let attached = AttachmentItem.from(url: url)
                if !attachments.contains(where: { $0.filePath == attached.filePath }) {
                    attachments.append(attached)
                }
            }
        }
    }

    private var canSend: Bool {
        !promptText.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || !attachments.isEmpty
    }

    private func captureScreenSnapshot() {
        withAnimation(LumiTheme.quickSpring) {
            isScreenCaptured = true
        }
        let screenAttachment = AttachmentItem(
            fileName: "screenshot_active_window.png",
            filePath: "/tmp/screenshot_active_window.png",
            fileSizeBytes: 245_000,
            mimeType: "image/png",
            previewSnippet: "Screen capture perception snapshot"
        )
        if !attachments.contains(where: { $0.fileName == screenAttachment.fileName }) {
            attachments.append(screenAttachment)
        }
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
        textView.font = NSFont.systemFont(ofSize: 13.5)
        textView.textColor = NSColor.labelColor
        textView.drawsBackground = false
        textView.isRichText = false
        textView.isAutomaticQuoteSubstitutionEnabled = false
        textView.isAutomaticDashSubstitutionEnabled = false
        textView.textContainerInset = NSSize(width: 0, height: 2)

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
