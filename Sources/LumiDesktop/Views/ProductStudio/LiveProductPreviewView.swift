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
    @State private var zoomScale: Double = 1.0
    @State private var hoveredElementTag: String? = nil
    @State private var isUrlCopied: Bool = false

    public var body: some View {
        VStack(spacing: 0) {
            // Master Browser Toolbar
            browserToolbar

            Divider().opacity(0.3)

            // Visual Point & Edit HUD Banner (if active)
            if isVisualInspectorActive {
                pointAndEditHUD
            }

            // WebView Container with Device Bezels & Zoom
            ZStack {
                colorScheme == .dark ? Color(red: 0.08, green: 0.08, blue: 0.10) : Color(red: 0.92, green: 0.92, blue: 0.94)

                if let project = sandboxEngine.activeProject {
                    ScrollView([.horizontal, .vertical]) {
                        deviceFrameContainer(for: project)
                            .scaleEffect(zoomScale)
                            .padding(24)
                            .frame(maxWidth: .infinity, maxHeight: .infinity)
                    }
                } else {
                    Text("No active project loaded")
                        .foregroundColor(Color.gray)
                }
            }
        }
    }

    private var browserToolbar: some View {
        HStack(spacing: 8) {
            // Nav Controls
            HStack(spacing: 2) {
                Button(action: { reloadTrigger = UUID() }) {
                    Image(systemName: "chevron.left")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                        .padding(5)
                }
                .buttonStyle(.plain)

                Button(action: { reloadTrigger = UUID() }) {
                    Image(systemName: "chevron.right")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                        .padding(5)
                }
                .buttonStyle(.plain)

                Button(action: { reloadTrigger = UUID() }) {
                    Image(systemName: "arrow.clockwise")
                        .font(.system(size: 11, weight: .medium))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(5)
                }
                .buttonStyle(.plain)
                .help("Reload Preview")
            }

            // SSL URL Address Bar
            if let project = sandboxEngine.activeProject {
                HStack(spacing: 6) {
                    Image(systemName: "lock.fill")
                        .font(.system(size: 9))
                        .foregroundColor(Color.green)

                    Text(project.localServerUrl)
                        .font(.system(size: 11, design: .monospaced))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                    Spacer()

                    Button(action: {
                        NSPasteboard.general.clearContents()
                        NSPasteboard.general.setString(project.localServerUrl, forType: .string)
                        withAnimation(LumiTheme.quickSpring) { isUrlCopied = true }
                        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
                            withAnimation(LumiTheme.quickSpring) { isUrlCopied = false }
                        }
                    }) {
                        Image(systemName: isUrlCopied ? "checkmark" : "doc.on.doc")
                            .font(.system(size: 10))
                            .foregroundColor(isUrlCopied ? LumiTheme.chatGptGreen : LumiTheme.textTertiary(for: colorScheme))
                    }
                    .buttonStyle(.plain)
                    .help("Copy Local URL")
                }
                .padding(.horizontal, 10)
                .padding(.vertical, 4)
                .background(
                    RoundedRectangle(cornerRadius: 6, style: .continuous)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                )
                .frame(maxWidth: 320)
            }

            Spacer()

            // Device Switcher Pills
            HStack(spacing: 2) {
                ForEach(DevicePreviewFrame.allCases, id: \.self) { frame in
                    Button(action: {
                        withAnimation(LumiTheme.quickSpring) {
                            deviceFrame = frame
                        }
                    }) {
                        Image(systemName: frame.icon)
                            .font(.system(size: 11))
                            .foregroundColor(deviceFrame == frame ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                            .padding(5)
                            .background(
                                RoundedRectangle(cornerRadius: 5)
                                    .fill(deviceFrame == frame ? LumiTheme.chatGptGreen.opacity(0.15) : Color.clear)
                            )
                    }
                    .buttonStyle(.plain)
                    .help(frame.rawValue)
                }
            }
            .padding(2)
            .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))

            // Zoom Scaler Menu
            Menu {
                Button("50%") { zoomScale = 0.5 }
                Button("75%") { zoomScale = 0.75 }
                Button("100% (Default)") { zoomScale = 1.0 }
                Button("125%") { zoomScale = 1.25 }
            } label: {
                Text("\(Int(zoomScale * 100))%")
                    .font(.system(size: 10.5, weight: .medium, design: .monospaced))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    .padding(.horizontal, 6)
                    .padding(.vertical, 3)
                    .background(RoundedRectangle(cornerRadius: 5).fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))
            }
            .menuStyle(.borderlessButton)
            .fixedSize()

            // Point & Edit Toggle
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

            // Open in External Browser
            if let project = sandboxEngine.activeProject, let url = URL(string: project.localServerUrl) {
                Button(action: { NSWorkspace.shared.open(url) }) {
                    Image(systemName: "safari")
                        .font(.system(size: 12))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(4)
                }
                .buttonStyle(.plain)
                .help("Open in Safari / Chrome")
            }
        }
        .padding(.horizontal, 12)
        .padding(.vertical, 6)
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(white: 0.98))
    }

    private var pointAndEditHUD: some View {
        HStack(spacing: 8) {
            Image(systemName: "cursorarrow.rays")
                .font(.system(size: 11, weight: .bold))
                .foregroundColor(LumiTheme.chatGptGreen)

            Text("Visual Point & Edit Mode Active: Click any DOM button, card, or text to prompt AI directly.")
                .font(.system(size: 11, weight: .medium))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Spacer()

            Button("Done") {
                withAnimation(LumiTheme.quickSpring) {
                    isVisualInspectorActive = false
                }
            }
            .font(.system(size: 10, weight: .bold))
            .foregroundColor(LumiTheme.chatGptGreen)
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 6)
        .background(LumiTheme.chatGptGreen.opacity(0.12))
    }

    @ViewBuilder
    private func deviceFrameContainer(for project: ProductProject) -> some View {
        let url = URL(fileURLWithPath: "\(project.sandboxDirectory)/index.html")

        switch deviceFrame {
        case .mobile:
            VStack {
                ZStack {
                    // Bezel
                    RoundedRectangle(cornerRadius: 44, style: .continuous)
                        .fill(Color(red: 0.10, green: 0.10, blue: 0.12))
                        .frame(width: 375 + 24, height: 720 + 24)
                        .shadow(color: Color.black.opacity(0.4), radius: 24, x: 0, y: 12)
                        .overlay(
                            RoundedRectangle(cornerRadius: 44, style: .continuous)
                                .stroke(Color(white: 0.25), lineWidth: 1.5)
                        )

                    // Webview
                    WebViewRepresentable(
                        url: url,
                        reloadTrigger: reloadTrigger,
                        isInspectorActive: isVisualInspectorActive,
                        onElementSelected: { elem in
                            hoveredElementTag = elem
                            onInspectElement(elem)
                        },
                        onError: { sandboxEngine.handleRuntimeError($0) }
                    )
                    .frame(width: 375, height: 720)
                    .clipShape(RoundedRectangle(cornerRadius: 36, style: .continuous))

                    // Dynamic Island
                    VStack {
                        Capsule()
                            .fill(Color.black)
                            .frame(width: 96, height: 24)
                            .overlay(
                                HStack(spacing: 8) {
                                    Circle().fill(Color(white: 0.2)).frame(width: 8, height: 8)
                                    Spacer()
                                    Circle().fill(Color(white: 0.15)).frame(width: 9, height: 9)
                                }
                                .padding(.horizontal, 10)
                            )
                            .padding(.top, 18)
                        Spacer()
                    }
                    .frame(width: 375, height: 720)
                }
            }

        case .tablet:
            VStack {
                ZStack {
                    RoundedRectangle(cornerRadius: 28, style: .continuous)
                        .fill(Color(red: 0.12, green: 0.12, blue: 0.14))
                        .frame(width: 720 + 24, height: 520 + 24)
                        .shadow(color: Color.black.opacity(0.35), radius: 20, x: 0, y: 10)
                        .overlay(
                            RoundedRectangle(cornerRadius: 28, style: .continuous)
                                .stroke(Color(white: 0.22), lineWidth: 1.2)
                        )

                    WebViewRepresentable(
                        url: url,
                        reloadTrigger: reloadTrigger,
                        isInspectorActive: isVisualInspectorActive,
                        onElementSelected: { elem in
                            hoveredElementTag = elem
                            onInspectElement(elem)
                        },
                        onError: { sandboxEngine.handleRuntimeError($0) }
                    )
                    .frame(width: 720, height: 520)
                    .clipShape(RoundedRectangle(cornerRadius: 20, style: .continuous))
                }
            }

        default:
            WebViewRepresentable(
                url: url,
                reloadTrigger: reloadTrigger,
                isInspectorActive: isVisualInspectorActive,
                onElementSelected: { elem in
                    hoveredElementTag = elem
                    onInspectElement(elem)
                },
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
        let prefs = WKWebpagePreferences()
        prefs.allowsContentJavaScript = true
        config.defaultWebpagePreferences = prefs
        config.preferences.setValue(true, forKey: "allowFileAccessFromFileURLs")
        config.setValue(true, forKey: "allowUniversalAccessFromFileURLs")

        let userContent = WKUserContentController()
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
