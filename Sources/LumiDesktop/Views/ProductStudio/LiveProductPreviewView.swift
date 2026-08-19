import SwiftUI
import WebKit
import AppKit

/// Embedded WebKit live preview with responsive device frames and visual Click-to-Edit inspector.
public struct LiveProductPreviewView: View {
    @ObservedObject var sandboxEngine: UniversalSandboxEngine
    @Binding var deviceFrame: DevicePreviewFrame
    let onInspectElement: (String) -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var isVisualInspectorActive: Bool = false
    @State private var reloadTrigger: UUID = UUID()

    public var body: some View {
        VStack(spacing: 0) {
            // Stage Toolbar
            stageToolbar

            Divider().opacity(0.3)

            // WebView Container with Device Bezels
            ZStack {
                colorScheme == .dark ? Color(red: 0.08, green: 0.08, blue: 0.10) : Color(red: 0.92, green: 0.92, blue: 0.94)

                if let project = sandboxEngine.activeProject {
                    deviceFrameContainer(for: project)
                } else {
                    Text("No active project loaded")
                        .foregroundColor(Color.gray)
                }
            }
        }
    }

    private var stageToolbar: some View {
        HStack(spacing: 10) {
            // Device Switcher Pills
            HStack(spacing: 2) {
                ForEach(DevicePreviewFrame.allCases, id: \.self) { frame in
                    Button(action: { deviceFrame = frame }) {
                        Image(systemName: frame.icon)
                            .font(.system(size: 11))
                            .foregroundColor(deviceFrame == frame ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                            .padding(6)
                            .background(
                                RoundedRectangle(cornerRadius: 6)
                                    .fill(deviceFrame == frame ? LumiTheme.chatGptGreen.opacity(0.15) : Color.clear)
                            )
                    }
                    .buttonStyle(.plain)
                    .help(frame.rawValue)
                }
            }
            .padding(2)
            .background(RoundedRectangle(cornerRadius: 8).fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))

            // URL Pill
            if let project = sandboxEngine.activeProject {
                HStack(spacing: 6) {
                    Circle()
                        .fill(Color.green)
                        .frame(width: 6, height: 6)
                    Text(project.localServerUrl)
                        .font(.system(size: 11, design: .monospaced))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                }
                .padding(.horizontal, 8)
                .padding(.vertical, 4)
                .background(Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
            }

            Spacer()

            // Visual Point & Edit Inspector Toggle
            Button(action: {
                withAnimation(LumiTheme.quickSpring) {
                    isVisualInspectorActive.toggle()
                }
            }) {
                HStack(spacing: 4) {
                    Image(systemName: isVisualInspectorActive ? "cursorarrow.rays" : "cursorarrow.click")
                    Text("Point & Edit")
                }
                .font(.system(size: 11, weight: .semibold))
                .foregroundColor(isVisualInspectorActive ? .white : LumiTheme.textSecondary(for: colorScheme))
                .padding(.horizontal, 8)
                .padding(.vertical, 4)
                .background(
                    Capsule().fill(isVisualInspectorActive ? LumiTheme.chatGptGreen : (colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                )
            }
            .buttonStyle(.plain)
            .help("Click any element in preview to target it with natural language")

            // Reload Button
            Button(action: { reloadTrigger = UUID() }) {
                Image(systemName: "arrow.clockwise")
                    .font(.system(size: 12))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    .padding(5)
            }
            .buttonStyle(.plain)
            .help("Reload Preview")

            // Open in External Browser
            if let project = sandboxEngine.activeProject, let url = URL(string: project.localServerUrl) {
                Button(action: { NSWorkspace.shared.open(url) }) {
                    Image(systemName: "safari")
                        .font(.system(size: 12))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(5)
                }
                .buttonStyle(.plain)
                .help("Open in Safari / Chrome")
            }

            // Open Project in Finder
            if let project = sandboxEngine.activeProject {
                Button(action: {
                    let url = URL(fileURLWithPath: project.sandboxDirectory)
                    NSWorkspace.shared.selectFile(nil, inFileViewerRootedAtPath: url.path)
                }) {
                    Image(systemName: "folder")
                        .font(.system(size: 12))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(5)
                }
                .buttonStyle(.plain)
                .help("Reveal Sandbox in macOS Finder")
            }
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 8)
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(white: 0.98))
    }

    @ViewBuilder
    private func deviceFrameContainer(for project: ProductProject) -> some View {
        let url = URL(fileURLWithPath: "\(project.sandboxDirectory)/index.html")

        switch deviceFrame {
        case .mobile:
            VStack {
                ZStack {
                    RoundedRectangle(cornerRadius: 38, style: .continuous)
                        .fill(Color(red: 0.10, green: 0.10, blue: 0.12))
                        .frame(width: 375 + 24, height: 680 + 24)
                        .shadow(color: Color.black.opacity(0.4), radius: 20, x: 0, y: 10)

                    WebViewRepresentable(
                        url: url,
                        reloadTrigger: reloadTrigger,
                        isInspectorActive: isVisualInspectorActive,
                        onElementSelected: onInspectElement,
                        onError: { sandboxEngine.handleRuntimeError($0) }
                    )
                    .frame(width: 375, height: 680)
                    .clipShape(RoundedRectangle(cornerRadius: 28, style: .continuous))
                }
            }
            .padding(16)

        case .tablet:
            VStack {
                ZStack {
                    RoundedRectangle(cornerRadius: 24, style: .continuous)
                        .fill(Color(red: 0.12, green: 0.12, blue: 0.14))
                        .frame(width: 680 + 20, height: 520 + 20)
                        .shadow(color: Color.black.opacity(0.3), radius: 16, x: 0, y: 8)

                    WebViewRepresentable(
                        url: url,
                        reloadTrigger: reloadTrigger,
                        isInspectorActive: isVisualInspectorActive,
                        onElementSelected: onInspectElement,
                        onError: { sandboxEngine.handleRuntimeError($0) }
                    )
                    .frame(width: 680, height: 520)
                    .clipShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
                }
            }
            .padding(16)

        default:
            WebViewRepresentable(
                url: url,
                reloadTrigger: reloadTrigger,
                isInspectorActive: isVisualInspectorActive,
                onElementSelected: onInspectElement,
                onError: { sandboxEngine.handleRuntimeError($0) }
            )
            .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
    }
}

// MARK: - AppKit WebKit WebView wrapper with Point & Edit JS injection

private struct WebViewRepresentable: NSViewRepresentable {
    let url: URL
    let reloadTrigger: UUID
    let isInspectorActive: Bool
    let onElementSelected: (String) -> Void
    let onError: (String) -> Void

    func makeCoordinator() -> Coordinator {
        Coordinator(self)
    }

    func makeNSView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        let userContent = WKUserContentController()

        // Message handler for clicks & errors
        userContent.add(context.coordinator, name: "lumiInspector")
        userContent.add(context.coordinator, name: "lumiError")
        config.userContentController = userContent

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = context.coordinator
        webView.setValue(false, forKey: "drawsBackground")

        webView.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        return webView
    }

    func updateNSView(_ nsView: WKWebView, context: Context) {
        if context.coordinator.lastTrigger != reloadTrigger {
            context.coordinator.lastTrigger = reloadTrigger
            nsView.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        }

        // Toggle inspector script
        let js = "window.__setLumiInspector && window.__setLumiInspector(\(isInspectorActive ? "true" : "false"));"
        nsView.evaluateJavaScript(js, completionHandler: nil)
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
        var parent: WebViewRepresentable
        var lastTrigger: UUID?

        init(_ parent: WebViewRepresentable) {
            self.parent = parent
            self.lastTrigger = parent.reloadTrigger
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            // Inject Point-and-Edit and error listeners
            let script = """
            (function() {
                window.onerror = function(msg, url, line) {
                    window.webkit && window.webkit.messageHandlers.lumiError.postMessage(msg + ' at line ' + line);
                };
                let inspectorEnabled = false;
                window.__setLumiInspector = function(val) {
                    inspectorEnabled = val;
                    document.body.style.cursor = val ? 'crosshair' : 'default';
                };
                document.addEventListener('click', function(e) {
                    if (!inspectorEnabled) return;
                    e.preventDefault();
                    e.stopPropagation();
                    const tag = e.target.tagName.toLowerCase();
                    const id = e.target.id ? '#' + e.target.id : '';
                    const text = (e.target.innerText || '').substring(0, 30);
                    window.webkit.messageHandlers.lumiInspector.postMessage(tag + id + ' ("' + text + '")');
                }, true);
            })();
            """
            webView.evaluateJavaScript(script, completionHandler: nil)
        }

        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            if message.name == "lumiInspector", let text = message.body as? String {
                parent.onElementSelected(text)
            } else if message.name == "lumiError", let err = message.body as? String {
                parent.onError(err)
            }
        }
    }
}
