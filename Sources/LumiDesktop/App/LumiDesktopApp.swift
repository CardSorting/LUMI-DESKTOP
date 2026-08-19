import SwiftUI
import AppKit

@main
struct LumiDesktopApp: App {
    @NSApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    var body: some Scene {
        WindowGroup {
            ContentView()
                .frame(minWidth: 900, minHeight: 600)
        }
        .windowStyle(.hiddenTitleBar)
        .commands {
            SidebarCommands()

            CommandGroup(replacing: .newItem) {
                Button("New Chat") {
                    _ = SessionStorageService.shared.createNewSession()
                }
                .keyboardShortcut("n", modifiers: .command)
            }

            CommandMenu("LUMI Engine") {
                Button("Toggle Quick Bar") {
                    appDelegate.toggleQuickBar()
                }
                .keyboardShortcut(" ", modifiers: [.command, .option])

                Button("Sync Engine from NPM") {
                    Task {
                        try? await NpmEngineSyncService.shared.syncEngineFromNpm(versionTag: "latest", force: true)
                    }
                }

                Button("Check for Engine Updates") {
                    Task {
                        await NpmEngineSyncService.shared.checkForUpdates()
                    }
                }

                Divider()

                Button("OpenAI Codex OAuth Status") {
                    CodexAuthService.shared.refreshStatus()
                }
            }
        }
    }
}
