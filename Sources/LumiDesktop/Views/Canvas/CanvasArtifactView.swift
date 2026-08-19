import SwiftUI
import AppKit

public struct CanvasArtifact: Identifiable, Hashable {
    public let id = UUID()
    public var title: String
    public var language: String
    public var content: String
    public var isEditable: Bool

    public init(title: String = "Untitled Artifact", language: String = "text", content: String, isEditable: Bool = true) {
        self.title = title
        self.language = language
        self.content = content
        self.isEditable = isEditable
    }
}

/// Interactive side-by-side Canvas panel inspired by ChatGPT Canvas and Claude Artifacts.
public struct CanvasArtifactView: View {
    @Binding var artifact: CanvasArtifact?
    let onClose: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var isCopied: Bool = false
    @State private var showLineNumbers: Bool = true
    @State private var isEditing: Bool = false

    public var body: some View {
        if let current = artifact {
            VStack(alignment: .leading, spacing: 0) {
                // Header Bar
                HStack(spacing: 10) {
                    // Document Icon & Title
                    Image(systemName: languageIcon(for: current.language))
                        .font(.system(size: 14, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)

                    Text(current.title)
                        .font(.system(size: 13, weight: .semibold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                        .lineLimit(1)

                    // Language Badge
                    Text(current.language.uppercased())
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                        .padding(.horizontal, 6)
                        .padding(.vertical, 2)
                        .background(Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))

                    Spacer()

                    // Action Controls
                    HStack(spacing: 6) {
                        // Line numbers toggle
                        Button(action: { showLineNumbers.toggle() }) {
                            Image(systemName: showLineNumbers ? "list.number" : "list.bullet")
                                .font(.system(size: 12))
                                .foregroundColor(showLineNumbers ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                        }
                        .buttonStyle(.plain)
                        .help("Toggle Line Numbers")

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
                .padding(.vertical, 10)
                .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(red: 0.94, green: 0.94, blue: 0.96))

                Divider().opacity(0.3)

                // Editor / Viewer Body
                ScrollView([.vertical, .horizontal]) {
                    HStack(alignment: .top, spacing: 0) {
                        // Optional Line Numbers
                        if showLineNumbers {
                            let lineCount = max(1, current.content.components(separatedBy: .newlines).count)
                            VStack(alignment: .trailing, spacing: 4) {
                                ForEach(1...lineCount, id: \.self) { lineNum in
                                    Text("\(lineNum)")
                                        .font(.system(size: 12, design: .monospaced))
                                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme).opacity(0.6))
                                }
                            }
                            .padding(.leading, 12)
                            .padding(.trailing, 10)
                            .padding(.vertical, 12)
                            .background(colorScheme == .dark ? Color.black.opacity(0.15) : Color.black.opacity(0.02))

                            Divider().opacity(0.2)
                        }

                        // Code / Text Display
                        Text(current.content)
                            .font(.system(size: 12.5, design: .monospaced))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                            .lineSpacing(4)
                            .padding(12)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .textSelection(.enabled)
                    }
                }
                .background(colorScheme == .dark ? Color(red: 0.09, green: 0.09, blue: 0.10) : Color.white)

                // Footer Status
                Divider().opacity(0.3)
                HStack {
                    Text("\(current.content.components(separatedBy: .newlines).count) lines · \(current.content.count) chars")
                        .font(.system(size: 10, design: .monospaced))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    Spacer()
                    Text("Canvas Artifact Workspace")
                        .font(.system(size: 10, weight: .medium))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }
                .padding(.horizontal, 12)
                .padding(.vertical, 6)
                .background(colorScheme == .dark ? Color(red: 0.11, green: 0.11, blue: 0.13) : Color(red: 0.95, green: 0.95, blue: 0.97))
            }
            .frame(minWidth: 380, idealWidth: 460, maxWidth: 620)
            .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color.white)
        }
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
