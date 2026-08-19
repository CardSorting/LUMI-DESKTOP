import SwiftUI
import AppKit

/// ChatGPT-styled attachment `+` button and context injection popover.
public struct AttachmentPickerView: View {
    @Binding var promptText: String
    @Environment(\.colorScheme) private var colorScheme

    public var body: some View {
        Menu {
            Button(action: selectFileToAttach) {
                Label("Attach File from Disk...", systemImage: "doc.badge.plus")
            }

            Button(action: { insertTextAtCursor("remember: ") }) {
                Label("Remember Fact into BroccoliDB", systemImage: "brain")
            }

            Button(action: { insertTextAtCursor("view: src/index.ts") }) {
                Label("Inspect Composition Root (`src/index.ts`)", systemImage: "eye.fill")
            }

            Button(action: { insertTextAtCursor("/benchmark") }) {
                Label("Insert `/benchmark` command", systemImage: "gauge.with.needle")
            }

            Button(action: { insertTextAtCursor("/doctor") }) {
                Label("Insert `/doctor` health check", systemImage: "stethoscope")
            }
        } label: {
            Image(systemName: "plus")
                .font(.system(size: 13, weight: .bold))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                .frame(width: 28, height: 28)
                .background(
                    Circle()
                        .fill(colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.06))
                )
        }
        .menuStyle(.borderlessButton)
        .fixedSize()
    }

    private func selectFileToAttach() {
        let openPanel = NSOpenPanel()
        openPanel.prompt = "Attach"
        openPanel.allowsMultipleSelection = false
        openPanel.canChooseDirectories = false
        openPanel.canCreateDirectories = false

        if openPanel.runModal() == .OK, let url = openPanel.url {
            let path = url.path
            insertTextAtCursor("view: \(path)")
        }
    }

    private func insertTextAtCursor(_ snippet: String) {
        if promptText.isEmpty {
            promptText = snippet
        } else {
            promptText += " \(snippet)"
        }
    }
}
