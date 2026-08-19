import SwiftUI
import AppKit

/// Minimalist, flattened project card with clean typography and streamlined actions.
public struct ProjectGridCardView: View {
    let project: ProductProject
    let isActive: Bool
    let onSelect: () -> Void
    let onDelete: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var isHovered: Bool = false
    @State private var showCopiedAlert: Bool = false

    public var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            // Header Row: Icon + Name + Active / Port Indicator
            HStack(spacing: 8) {
                Image(systemName: project.archetype.systemIcon)
                    .font(.system(size: 13, weight: .medium))
                    .foregroundColor(isActive ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))

                Text(project.name)
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .lineLimit(1)

                Spacer()

                if isActive {
                    HStack(spacing: 4) {
                        Circle()
                            .fill(LumiTheme.chatGptGreen)
                            .frame(width: 6, height: 6)
                        Text("Active")
                            .font(.system(size: 11, weight: .medium))
                            .foregroundColor(LumiTheme.chatGptGreen)
                    }
                } else {
                    Text(":\(project.localServerPort)")
                        .font(.system(size: 11, weight: .regular, design: .monospaced))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
            }

            // Subtitle: Primary Tech Framework
            Text(project.techStack.primaryFramework)
                .font(.system(size: 12))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                .lineLimit(1)

            Spacer(minLength: 4)

            // Bottom Actions Bar
            HStack(spacing: 6) {
                // Primary Action Button
                Button(action: onSelect) {
                    HStack(spacing: 4) {
                        Image(systemName: isActive ? "checkmark" : (project.archetype.isGameEngine ? "play.fill" : "arrow.right"))
                            .font(.system(size: 10, weight: .semibold))
                        Text(isActive ? "Loaded" : (project.archetype.isGameEngine ? "Play" : "Open"))
                            .font(.system(size: 11, weight: .semibold))
                    }
                    .foregroundColor(isActive ? LumiTheme.chatGptGreen : (colorScheme == .dark ? Color.white : Color.black))
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 5)
                    .background(
                        RoundedRectangle(cornerRadius: 6)
                            .fill(isActive ? LumiTheme.chatGptGreen.opacity(0.15) : (colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.06)))
                    )
                }
                .buttonStyle(.plain)

                // Secondary Icon Actions
                Button(action: openInBrowser) {
                    Image(systemName: "globe")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .frame(width: 26, height: 26)
                        .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.04)))
                }
                .buttonStyle(.plain)
                .help("Open in Browser (http://localhost:\(project.localServerPort))")

                Button(action: revealInFinder) {
                    Image(systemName: "folder")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .frame(width: 26, height: 26)
                        .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.04)))
                }
                .buttonStyle(.plain)
                .help("Reveal in Finder")

                Button(action: copyUrl) {
                    Image(systemName: showCopiedAlert ? "checkmark" : "doc.on.doc")
                        .font(.system(size: 11))
                        .foregroundColor(showCopiedAlert ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                        .frame(width: 26, height: 26)
                        .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.04)))
                }
                .buttonStyle(.plain)
                .help("Copy URL")

                Button(action: onDelete) {
                    Image(systemName: "trash")
                        .font(.system(size: 11))
                        .foregroundColor(Color.red.opacity(0.7))
                        .frame(width: 26, height: 26)
                        .background(RoundedRectangle(cornerRadius: 6).fill(Color.red.opacity(0.08)))
                }
                .buttonStyle(.plain)
                .help("Delete Project")
            }
        }
        .padding(12)
        .frame(minHeight: 104)
        .background(
            RoundedRectangle(cornerRadius: 10)
                .fill(colorScheme == .dark ? Color(red: 0.13, green: 0.13, blue: 0.15) : Color.white)
        )
        .overlay(
            RoundedRectangle(cornerRadius: 10)
                .stroke(
                    isActive ? LumiTheme.chatGptGreen.opacity(0.7) : (isHovered ? LumiTheme.textTertiary(for: colorScheme).opacity(0.5) : LumiTheme.border(for: colorScheme)),
                    lineWidth: isActive ? 1.2 : 0.8
                )
        )
        .onHover { hover in
            isHovered = hover
        }
    }

    private func openInBrowser() {
        if let url = URL(string: project.localServerUrl) {
            NSWorkspace.shared.open(url)
        }
    }

    private func revealInFinder() {
        NSWorkspace.shared.selectFile(nil, inFileViewerRootedAtPath: project.sandboxDirectory)
    }

    private func copyUrl() {
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(project.localServerUrl, forType: .string)
        withAnimation(LumiTheme.quickSpring) {
            showCopiedAlert = true
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
            withAnimation(LumiTheme.quickSpring) {
                showCopiedAlert = false
            }
        }
    }
}
