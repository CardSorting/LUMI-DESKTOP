import SwiftUI
import AppKit

/// 1-Click Release & Distribution Center for exporting products from the sandbox.
public struct ReleaseCenterView: View {
    let project: ProductProject
    @Environment(\.colorScheme) private var colorScheme
    @State private var exportedMessage: String? = nil

    public var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                // Header
                VStack(alignment: .leading, spacing: 4) {
                    Text("Release & Distribution Center")
                        .font(.system(size: 16, weight: .bold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    Text("Export your running product to standalone formats ready to share or run locally.")
                        .font(.system(size: 12))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }

                if let msg = exportedMessage {
                    HStack(spacing: 8) {
                        Image(systemName: "checkmark.circle.fill")
                            .foregroundColor(LumiTheme.chatGptGreen)
                        Text(msg)
                            .font(.system(size: 12, weight: .medium))
                            .foregroundColor(LumiTheme.chatGptGreen)
                    }
                    .padding(10)
                    .background(LumiTheme.chatGptGreen.opacity(0.12))
                    .cornerRadius(8)
                }

                // Export Options Grid
                VStack(spacing: 12) {
                    exportCard(
                        icon: "doc.richtext.fill",
                        title: "Export Standalone Single-File App (.html)",
                        description: "Self-contained HTML package with embedded styles & scripts. Double-click to run anywhere.",
                        actionTitle: "Save HTML...",
                        action: exportSingleFileHtml
                    )

                    exportCard(
                        icon: "archivebox.fill",
                        title: "Download Project ZIP Archive",
                        description: "Complete bundle of all synthesized files, assets, and project configurations.",
                        actionTitle: "Save ZIP...",
                        action: exportZipBundle
                    )

                    exportCard(
                        icon: "folder.fill",
                        title: "Reveal in macOS Finder",
                        description: "Open the sandbox directory directly in Finder.",
                        actionTitle: "Open Finder",
                        action: revealInFinder
                    )
                }
            }
            .padding(20)
        }
        .background(colorScheme == .dark ? Color(red: 0.10, green: 0.10, blue: 0.12) : Color.white)
    }

    private func exportCard(icon: String, title: String, description: String, actionTitle: String, action: @escaping () -> Void) -> some View {
        HStack(spacing: 14) {
            Image(systemName: icon)
                .font(.system(size: 24))
                .foregroundColor(LumiTheme.chatGptGreen)
                .frame(width: 36)

            VStack(alignment: .leading, spacing: 3) {
                Text(title)
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                Text(description)
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }

            Spacer()

            Button(action: action) {
                Text(actionTitle)
                    .font(.system(size: 12, weight: .semibold))
                    .foregroundColor(.white)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 7)
                    .background(Capsule().fill(LumiTheme.chatGptGreen))
            }
            .buttonStyle(.plain)
        }
        .padding(14)
        .background(
            RoundedRectangle(cornerRadius: 10, style: .continuous)
                .fill(colorScheme == .dark ? Color(red: 0.14, green: 0.14, blue: 0.16) : Color(white: 0.98))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 10, style: .continuous)
                .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.8)
        )
    }

    private func exportSingleFileHtml() {
        let savePanel = NSSavePanel()
        savePanel.nameFieldStringValue = "\(project.slug).html"
        if savePanel.runModal() == .OK, let targetUrl = savePanel.url {
            let srcPath = "\(project.sandboxDirectory)/index.html"
            if let content = try? String(contentsOfFile: srcPath, encoding: .utf8) {
                try? content.write(to: targetUrl, atomically: true, encoding: .utf8)
                exportedMessage = "Exported standalone application to \(targetUrl.lastPathComponent)"
            }
        }
    }

    private func exportZipBundle() {
        let savePanel = NSSavePanel()
        savePanel.nameFieldStringValue = "\(project.slug).zip"
        if savePanel.runModal() == .OK, let targetUrl = savePanel.url {
            let task = Process()
            task.launchPath = "/usr/bin/zip"
            task.arguments = ["-r", targetUrl.path, "."]
            task.currentDirectoryPath = project.sandboxDirectory
            try? task.run()
            task.waitUntilExit()
            exportedMessage = "Archived project to \(targetUrl.lastPathComponent)"
        }
    }

    private func revealInFinder() {
        let url = URL(fileURLWithPath: project.sandboxDirectory)
        NSWorkspace.shared.selectFile(nil, inFileViewerRootedAtPath: url.path)
    }
}
