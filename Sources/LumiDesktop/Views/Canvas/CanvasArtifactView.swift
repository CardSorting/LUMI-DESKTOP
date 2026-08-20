import SwiftUI
import AppKit
import WebKit

public enum CanvasViewMode: String, CaseIterable {
    case preview = "Preview"
    case code = "Code"

    public var icon: String {
        switch self {
        case .preview: return "eye.fill"
        case .code: return "curlybraces"
        }
    }
}

public struct CanvasArtifact: Identifiable, Hashable {
    public let id = UUID()
    public var title: String
    public var language: String
    public var content: String
    public var previewUrl: String?
    public var localServerPort: Int?
    public var previousContent: String?
    public var isEditable: Bool

    public init(
        title: String = "Untitled Artifact",
        language: String = "html",
        content: String,
        previewUrl: String? = nil,
        localServerPort: Int? = nil,
        previousContent: String? = nil,
        isEditable: Bool = true
    ) {
        self.title = title
        self.language = language
        self.content = content
        self.previewUrl = previewUrl
        self.localServerPort = localServerPort
        self.previousContent = previousContent
        self.isEditable = isEditable
    }
}

/// Claude Artifacts 2.0 side-by-side interactive canvas panel.
/// Runs live interactive HTML5/Canvas2D/WebGL games in Preview mode and syntax-highlighted code in Code mode.
public struct CanvasArtifactView: View {
    @Binding var artifact: CanvasArtifact?
    var onRefineArtifact: ((String) -> Void)? = nil
    let onClose: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var viewMode: CanvasViewMode = .preview
    @State private var isCopied: Bool = false
    @State private var showLineNumbers: Bool = true
    @State private var fontSize: CGFloat = 12.5
    @State private var refinementPrompt: String = ""
    @State private var reloadTrigger: UUID = UUID()

    public var body: some View {
        if let current = artifact {
            VStack(alignment: .leading, spacing: 0) {
                // Top Master Header Bar
                headerBar(for: current)

                Divider().opacity(0.2)

                // Secondary Toolbar (Claude View Mode Switcher + Actions)
                secondaryToolbar(for: current)

                Divider().opacity(0.15)

                // Main Stage Body (Live Interactive Preview OR Clean Code Viewer)
                ZStack {
                    if viewMode == .preview {
                        previewModeBody(for: current)
                    } else {
                        codeModeBody(for: current)
                    }
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity)

                // Bottom Inline AI Refinement Dock
                refinementDock(for: current)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(
                VisualEffectBlur(material: .sidebar, blendingMode: .behindWindow, state: .active)
                    .overlay(
                        colorScheme == .dark
                            ? Color(red: 0.08, green: 0.08, blue: 0.10).opacity(0.95)
                            : Color(white: 0.98).opacity(0.95)
                    )
            )
        }
    }

    // MARK: - Header Bar

    private func headerBar(for current: CanvasArtifact) -> some View {
        HStack(spacing: 10) {
            // Back to Chat Button
            Button(action: onClose) {
                HStack(spacing: 5) {
                    Image(systemName: "chevron.left")
                        .font(.system(size: 11, weight: .bold))
                    Text("Chat")
                        .font(.system(size: 12, weight: .semibold))
                }
                .foregroundColor(LumiTheme.chatGptGreen)
                .padding(.horizontal, 9)
                .padding(.vertical, 4.5)
                .background(
                    RoundedRectangle(cornerRadius: 6)
                        .fill(LumiTheme.chatGptGreen.opacity(0.12))
                )
            }
            .buttonStyle(.plain)
            .help("Back to Chat Conversation")

            ZStack {
                Circle()
                    .fill(LumiTheme.chatGptGreen.opacity(0.15))
                    .frame(width: 26, height: 26)
                Image(systemName: "gamecontroller.fill")
                    .font(.system(size: 12, weight: .bold))
                    .foregroundColor(LumiTheme.chatGptGreen)
            }

            VStack(alignment: .leading, spacing: 1) {
                Text(current.title)
                    .font(.system(size: 13, weight: .bold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .lineLimit(1)

                Text("ARTIFACT · 60 FPS INTERACTIVE")
                    .font(.system(size: 9.5, weight: .bold, design: .monospaced))
                    .foregroundColor(LumiTheme.chatGptGreen)
            }

            Spacer()

            // Header Actions
            HStack(spacing: 6) {
                // Restart / Reload Game Preview Button
                Button(action: { reloadTrigger = UUID() }) {
                    Image(systemName: "arrow.clockwise")
                        .font(.system(size: 11, weight: .medium))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(5)
                        .background(
                            RoundedRectangle(cornerRadius: 6)
                                .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                        )
                }
                .buttonStyle(.plain)
                .help("Restart Game Preview")

                // Open in Safari Button
                if let urlString = current.previewUrl, let url = URL(string: urlString) {
                    Button(action: { NSWorkspace.shared.open(url) }) {
                        Image(systemName: "safari")
                            .font(.system(size: 12))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                            .padding(5)
                            .background(
                                RoundedRectangle(cornerRadius: 6)
                                    .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                            )
                    }
                    .buttonStyle(.plain)
                    .help("Open in Browser (\(urlString))")
                }

                // Copy Code Button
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
                            .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                    )
                }
                .buttonStyle(.plain)

                // Close Button
                Button(action: onClose) {
                    Image(systemName: "xmark")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                        .padding(5)
                }
                .buttonStyle(.plain)
                .help("Close Artifact")
            }
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 8)
    }

    // MARK: - Secondary Toolbar

    private func secondaryToolbar(for current: CanvasArtifact) -> some View {
        HStack(spacing: 10) {
            // Claude-Style Segmented View Mode Switcher
            HStack(spacing: 2) {
                ForEach(CanvasViewMode.allCases, id: \.self) { mode in
                    Button(action: {
                        withAnimation(LumiTheme.quickSpring) {
                            viewMode = mode
                        }
                    }) {
                        HStack(spacing: 5) {
                            Image(systemName: mode.icon)
                                .font(.system(size: 10.5))
                            Text(mode.rawValue)
                                .font(.system(size: 11.5, weight: viewMode == mode ? .bold : .medium))
                        }
                        .foregroundColor(viewMode == mode ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                        .padding(.horizontal, 10)
                        .padding(.vertical, 4)
                        .background(
                            Capsule().fill(viewMode == mode ? LumiTheme.chatGptGreen.opacity(0.15) : Color.clear)
                        )
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(2)
            .background(Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.03)))

            Spacer()

            if viewMode == .code {
                // Line count
                Text("\(current.content.components(separatedBy: .newlines).count) lines")
                    .font(.system(size: 10.5, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                // Line numbers toggle
                Button(action: { showLineNumbers.toggle() }) {
                    Image(systemName: showLineNumbers ? "list.number" : "list.bullet")
                        .font(.system(size: 11))
                        .foregroundColor(showLineNumbers ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                        .padding(4)
                }
                .buttonStyle(.plain)
                .help("Toggle Line Numbers")
            } else {
                HStack(spacing: 4) {
                    Circle().fill(Color.green).frame(width: 6, height: 6)
                    Text("60 FPS LIVE")
                        .font(.system(size: 9.5, weight: .bold, design: .monospaced))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }
                .padding(.horizontal, 6)
                .padding(.vertical, 2.5)
                .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
            }
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 6)
    }

    // MARK: - Preview Mode (Live Interactive WKWebView)

    private func previewModeBody(for current: CanvasArtifact) -> some View {
        ZStack {
            if let previewUrlString = current.previewUrl, let url = URL(string: previewUrlString) {
                ArtifactWebKitRepresentable(url: url, htmlContent: current.content, reloadTrigger: reloadTrigger)
            } else {
                ArtifactHtmlStringRepresentable(htmlString: current.content, reloadTrigger: reloadTrigger)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Color.black)
    }

    // MARK: - Code Mode (Syntax Highlighted Code)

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
                    .background(colorScheme == .dark ? Color.black.opacity(0.22) : Color.black.opacity(0.03))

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
        .background(colorScheme == .dark ? Color(red: 0.05, green: 0.05, blue: 0.07) : Color.white)
    }

    // MARK: - Bottom Inline Refinement Dock

    private func refinementDock(for current: CanvasArtifact) -> some View {
        VStack(spacing: 6) {
            Divider().opacity(0.2)

            // Clean Inline Prompt Bar
            HStack(spacing: 8) {
                Image(systemName: "sparkles")
                    .font(.system(size: 12))
                    .foregroundColor(LumiTheme.chatGptGreen)

                TextField("Ask LUMI to modify or remix this game...", text: $refinementPrompt)
                    .textFieldStyle(.plain)
                    .font(.system(size: 12))
                    .onSubmit(submitRefinement)

                if !refinementPrompt.isEmpty {
                    Button(action: submitRefinement) {
                        Image(systemName: "arrow.up.circle.fill")
                            .font(.system(size: 17))
                            .foregroundColor(LumiTheme.chatGptGreen)
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, 10)
            .padding(.vertical, 6)
            .background(
                RoundedRectangle(cornerRadius: 8)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.03))
            )
            .overlay(
                RoundedRectangle(cornerRadius: 8)
                    .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.7)
            )
            .padding(.horizontal, 12)
            .padding(.bottom, 8)
        }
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
}

// MARK: - Embedded WebKit Representables for Artifact Preview

public struct ArtifactWebKitRepresentable: NSViewRepresentable {
    let url: URL
    let htmlContent: String
    let reloadTrigger: UUID

    public func makeNSView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.preferences.setValue(true, forKey: "allowFileAccessFromFileURLs")
        config.setValue(true, forKey: "allowUniversalAccessFromFileURLs")

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.setValue(false, forKey: "drawsBackground")
        if !htmlContent.isEmpty {
            webView.loadHTMLString(htmlContent, baseURL: url)
        } else if url.isFileURL {
            webView.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        } else {
            webView.load(URLRequest(url: url))
        }
        return webView
    }

    public func updateNSView(_ nsView: WKWebView, context: Context) {
        if !htmlContent.isEmpty {
            nsView.loadHTMLString(htmlContent, baseURL: url)
        } else if url.isFileURL {
            nsView.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        } else {
            nsView.load(URLRequest(url: url))
        }
    }
}

public struct ArtifactHtmlStringRepresentable: NSViewRepresentable {
    let htmlString: String
    let reloadTrigger: UUID

    public func makeNSView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.preferences.setValue(true, forKey: "allowFileAccessFromFileURLs")
        config.setValue(true, forKey: "allowUniversalAccessFromFileURLs")

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.setValue(false, forKey: "drawsBackground")
        webView.loadHTMLString(htmlString, baseURL: nil)
        return webView
    }

    public func updateNSView(_ nsView: WKWebView, context: Context) {
        nsView.loadHTMLString(htmlString, baseURL: nil)
    }
}
