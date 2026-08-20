import AppKit
import SwiftUI

/// AppKit Delegate managing native window characteristics and floating companion panels.
@MainActor
public final class AppDelegate: NSObject, NSApplicationDelegate {
    public static var shared: AppDelegate?

    private var quickBarWindow: NSPanel?

    public func applicationDidFinishLaunching(_ notification: Notification) {
        AppDelegate.shared = self

        // Customize main window
        if let window = NSApplication.shared.windows.first {
            window.titleVisibility = .hidden
            window.titlebarAppearsTransparent = true
            window.styleMask.insert(.fullSizeContentView)
            window.isMovableByWindowBackground = true
            window.isOpaque = false
            window.backgroundColor = .clear
            window.hasShadow = true
        }
    }

    public func toggleQuickBar() {
        if let window = quickBarWindow, window.isVisible {
            window.orderOut(nil)
            return
        }

        if quickBarWindow == nil {
            let panel = NSPanel(
                contentRect: NSRect(x: 0, y: 0, width: 620, height: 80),
                styleMask: [.nonactivatingPanel, .fullSizeContentView],
                backing: .buffered,
                defer: false
            )
            panel.isFloatingPanel = true
            panel.level = .floating
            panel.isOpaque = false
            panel.backgroundColor = .clear
            panel.hasShadow = true
            panel.center()

            let quickView = LumiQuickBarView(
                bridge: LumiBridgeService.shared,
                onOpenFullApp: { prompt in
                    self.quickBarWindow?.orderOut(nil)
                    NSApplication.shared.activate(ignoringOtherApps: true)
                },
                onDismiss: {
                    self.quickBarWindow?.orderOut(nil)
                }
            )

            panel.contentView = NSHostingView(rootView: quickView)
            self.quickBarWindow = panel
        }

        quickBarWindow?.center()
        quickBarWindow?.makeKeyAndOrderFront(nil)
        NSApplication.shared.activate(ignoringOtherApps: true)
    }
}
