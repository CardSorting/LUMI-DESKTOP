import SwiftUI
import AppKit

public enum CanvasViewMode: String, CaseIterable {
    case preview = "Preview"
    case code = "Code"
    case diff = "Diff"

    public var icon: String {
        switch self {
        case .preview: return "eye.fill"
        case .code: return "curlybraces"
        case .diff: return "square.split.2x1"
        }
    }
}

public struct CanvasArtifact: Identifiable, Hashable {
    public let id = UUID()
    public var title: String
    public var language: String
    public var content: String
    public var previousContent: String?
    public var isEditable: Bool

    public init(title: String = "Untitled Artifact", language: String = "text", content: String, previousContent: String? = nil, isEditable: Bool = true) {
        self.title = title
        self.language = language
        self.content = content
        self.previousContent = previousContent
        self.isEditable = isEditable
    }
}

/// Interactive side-by-side Canvas panel inspired by Claude Artifacts 2.0 and ChatGPT Canvas.
public struct CanvasArtifactView: View {
    @Binding var artifact: CanvasArtifact?
    var onRefineArtifact: ((String) -> Void)? = nil
    let onClose: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var viewMode: CanvasViewMode = .code
    @State private var isCopied: Bool = false
    @State private var showLineNumbers: Bool = true
    @State private var fontSize: CGFloat = 12.5
    @State private var refinementPrompt: String = ""
    @State private var searchQuery: String = ""

    private let refineChips = [
        "✨ Polish Design",
        "📱 Make Responsive",
        "🛡️ Add Type Safety",
        "💬 Add Comments"
    ]

    public var body: some View {
        if let current = artifact {
            VStack(alignment: .leading, spacing: 0) {
                // Top Master Header Bar
                headerBar(for: current)

                Divider().opacity(0.3)

                // Secondary Toolbar (View Mode Segment + Font Size + Search)
                secondaryToolbar(for: current)

                Divider().opacity(0.2)

                // Main Stage Body
                ZStack {
                    switch viewMode {
                    case .preview:
                        previewModeBody(for: current)
                    case .code:
                        codeModeBody(for: current)
                    case .diff:
                        diffModeBody(for: current)
                    }
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity)

                // Bottom Inline AI Refinement Dock
                refinementDock(for: current)
            }
            .frame(minWidth: 420, idealWidth: 540, maxWidth: 720)
            .background(colorScheme == .dark ? Color(red: 0.11, green: 0.11, blue: 0.13) : Color.white)
        }
    }

    private func headerBar(for current: CanvasArtifact) -> some View {
        HStack(spacing: 10) {
            Image(systemName: languageIcon(for: current.language))
                .font(.system(size: 14, weight: .semibold))
                .foregroundColor(LumiTheme.chatGptGreen)

            VStack(alignment: .leading, spacing: 1) {
                Text(current.title)
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .lineLimit(1)

                Text("\(current.language.uppercased()) · \(current.content.components(separatedBy: .newlines).count) lines")
                    .font(.system(size: 10, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            }

            Spacer()

            // Header Actions
            HStack(spacing: 6) {
                // Copy Button
                Button(action: copyContent) {
                    HStack(spacing: 4) {
                        Image(systemName: isCopied ? "checkmark" : "doc.on.doc")
                        Text(isCopied ? "Copied" : "Copy")
                    }
                    .font(.system(size: 11, weight: .medium))
                    .foregroundColor(isCopied ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                    .background(
                        RoundedRectangle(cornerRadius: 6)
                            .fill(colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.05))
                    )
                }
                .buttonStyle(.plain)

                // Export Button
                Button(action: exportToFile) {
                    Image(systemName: "square.and.arrow.down")
                        .font(.system(size: 12))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(5)
                        .background(
                            RoundedRectangle(cornerRadius: 6)
                                .fill(colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.05))
                        )
                }
                .buttonStyle(.plain)
                .help("Export to File")

                // Close Button
                Button(action: onClose) {
                    Image(systemName: "xmark")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                        .padding(5)
                }
                .buttonStyle(.plain)
            }
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 8)
        .background(colorScheme == .dark ? Color(red: 0.13, green: 0.13, blue: 0.15) : Color(red: 0.94, green: 0.94, blue: 0.96))
    }

    private func secondaryToolbar(for current: CanvasArtifact) -> some View {
        HStack(spacing: 10) {
            // View Mode Segmented Control
            HStack(spacing: 2) {
                ForEach(CanvasViewMode.allCases, id: \.self) { mode in
                    Button(action: {
                        withAnimation(LumiTheme.quickSpring) {
                            viewMode = mode
                        }
                    }) {
                        HStack(spacing: 4) {
                            Image(systemName: mode.icon)
                                .font(.system(size: 10))
                            Text(mode.rawValue)
                                .font(.system(size: 11, weight: .medium))
                        }
                        .foregroundColor(viewMode == mode ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                        .padding(.horizontal, 8)
                        .padding(.vertical, 3.5)
                        .background(
                            Capsule().fill(viewMode == mode ? LumiTheme.chatGptGreen.opacity(0.15) : Color.clear)
                        )
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(2)
            .background(Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))

            Spacer()

            // Font Scaler
            HStack(spacing: 4) {
                Button(action: { fontSize = max(9.0, fontSize - 1.0) }) {
                    Text("A-")
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(.horizontal, 5)
                        .padding(.vertical, 2)
                }
                .buttonStyle(.plain)

                Button(action: { fontSize = min(20.0, fontSize + 1.0) }) {
                    Text("A+")
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(.horizontal, 5)
                        .padding(.vertical, 2)
                }
                .buttonStyle(.plain)
            }
            .padding(2)
            .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))

            // Line numbers toggle
            Button(action: { showLineNumbers.toggle() }) {
                Image(systemName: showLineNumbers ? "list.number" : "list.bullet")
                    .font(.system(size: 11))
                    .foregroundColor(showLineNumbers ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                    .padding(4)
            }
            .buttonStyle(.plain)
            .help("Toggle Line Numbers")
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 6)
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(white: 0.98))
    }

    private func codeModeBody(for current: CanvasArtifact) -> some View {
        ScrollView([.vertical, .horizontal]) {
            HStack(alignment: .top, spacing: 0) {
                if showLineNumbers {
                    let lineCount = max(1, current.content.components(separatedBy: .newlines).count)
                    VStack(alignment: .trailing, spacing: 4) {
                        ForEach(1...lineCount, id: \.self) { lineNum in
                            Text("\(lineNum)")
                                .font(.system(size: fontSize, design: .monospaced))
                                .foregroundColor(LumiTheme.textTertiary(for: colorScheme).opacity(0.6))
                        }
                    }
                    .padding(.leading, 12)
                    .padding(.trailing, 10)
                    .padding(.vertical, 12)
                    .background(colorScheme == .dark ? Color.black.opacity(0.18) : Color.black.opacity(0.02))

                    Divider().opacity(0.2)
                }

                Text(current.content)
                    .font(.system(size: fontSize, design: .monospaced))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .lineSpacing(4)
                    .padding(12)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .textSelection(.enabled)
            }
        }
        .background(colorScheme == .dark ? Color(red: 0.09, green: 0.09, blue: 0.10) : Color.white)
    }

    private func previewModeBody(for current: CanvasArtifact) -> some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 12) {
                if current.language.lowercased() == "md" || current.language.lowercased() == "markdown" {
                    MarkdownContentView(current.content)
                } else {
                    Text(current.content)
                        .font(.system(size: fontSize + 1))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                        .lineSpacing(6)
                }
            }
            .padding(16)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .background(colorScheme == .dark ? Color(red: 0.09, green: 0.09, blue: 0.10) : Color.white)
    }

    private func diffModeBody(for current: CanvasArtifact) -> some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 2) {
                let lines = current.content.components(separatedBy: .newlines)
                ForEach(Array(lines.enumerated()), id: \.offset) { idx, line in
                    HStack(spacing: 8) {
                        Text("\(idx + 1)")
                            .font(.system(size: 11, design: .monospaced))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                            .frame(width: 28, alignment: .trailing)

                        Text(line)
                            .font(.system(size: fontSize, design: .monospaced))
                            .foregroundColor(line.hasPrefix("+") ? Color.green : (line.hasPrefix("-") ? Color.red : LumiTheme.textPrimary(for: colorScheme)))
                    }
                    .padding(.horizontal, 10)
                    .padding(.vertical, 2)
                    .background(
                        line.hasPrefix("+") ? Color.green.opacity(0.1) : (line.hasPrefix("-") ? Color.red.opacity(0.1) : Color.clear)
                    )
                }
            }
            .padding(.vertical, 8)
        }
        .background(colorScheme == .dark ? Color(red: 0.09, green: 0.09, blue: 0.10) : Color.white)
    }

    private func refinementDock(for current: CanvasArtifact) -> some View {
        VStack(spacing: 6) {
            Divider().opacity(0.3)

            // Quick Refinement Chips
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 6) {
                    ForEach(refineChips, id: \.self) { chip in
                        Button(action: {
                            refinementPrompt = "Please \(chip.lowercased()) on '\(current.title)'"
                            submitRefinement()
                        }) {
                            Text(chip)
                                .font(.system(size: 10.5, weight: .medium))
                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                .padding(.horizontal, 8)
                                .padding(.vertical, 4)
                                .background(
                                    Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                                )
                        }
                        .buttonStyle(.plain)
                    }
                }
                .padding(.horizontal, 12)
            }

            // Inline Prompt Textfield
            HStack(spacing: 8) {
                Image(systemName: "sparkles")
                    .font(.system(size: 12))
                    .foregroundColor(LumiTheme.chatGptGreen)

                TextField("Ask LUMI to refine or update this artifact...", text: $refinementPrompt)
                    .textFieldStyle(.plain)
                    .font(.system(size: 12))
                    .onSubmit(submitRefinement)

                if !refinementPrompt.isEmpty {
                    Button(action: submitRefinement) {
                        Image(systemName: "arrow.up.circle.fill")
                            .font(.system(size: 16))
                            .foregroundColor(LumiTheme.chatGptGreen)
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, 10)
            .padding(.vertical, 6)
            .background(
                RoundedRectangle(cornerRadius: 8)
                    .fill(colorScheme == .dark ? Color(red: 0.14, green: 0.14, blue: 0.16) : Color.white)
            )
            .overlay(
                RoundedRectangle(cornerRadius: 8)
                    .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6)
            )
            .padding(.horizontal, 12)
            .padding(.bottom, 8)
        }
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(red: 0.96, green: 0.96, blue: 0.98))
    }

    private func submitRefinement() {
        let trimmed = refinementPrompt.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        refinementPrompt = ""
        onRefineArtifact?(trimmed)
    }

    private func copyContent() {
        guard let current = artifact else { return }
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(current.content, forType: .string)

        withAnimation(LumiTheme.quickSpring) { isCopied = true }
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.0) {
            withAnimation(LumiTheme.quickSpring) { isCopied = false }
        }
    }

    private func exportToFile() {
        guard let current = artifact else { return }
        let savePanel = NSSavePanel()
        savePanel.nameFieldStringValue = "\(current.title).\(current.language)"
        savePanel.canCreateDirectories = true

        if savePanel.runModal() == .OK, let url = savePanel.url {
            try? current.content.write(to: url, atomically: true, encoding: .utf8)
        }
    }

    private func languageIcon(for lang: String) -> String {
        switch lang.lowercased() {
        case "swift": return "swift"
        case "ts", "typescript", "js", "javascript": return "curlybraces"
        case "py", "python": return "chevron.left.forwardslash.chevron.right"
        case "html", "css": return "globe"
        case "md", "markdown": return "doc.richtext"
        default: return "doc.text.fill"
        }
    }
}

