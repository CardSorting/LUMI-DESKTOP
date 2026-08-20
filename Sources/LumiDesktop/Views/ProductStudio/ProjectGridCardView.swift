import SwiftUI
import AppKit

/// Minimalist, high-energy Game Arcade Card with 60 FPS badges and 1-click play.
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
            // Header Row: Game Icon + Title + 60 FPS Badge
            HStack(spacing: 8) {
                Image(systemName: project.archetype.systemIcon)
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundColor(isActive ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))

                Text(project.name)
                    .font(.system(size: 13, weight: .bold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .lineLimit(1)

                Spacer()

                HStack(spacing: 4) {
                    Circle()
                        .fill(isActive ? LumiTheme.chatGptGreen : LumiTheme.chatGptGreen.opacity(0.8))
                        .frame(width: 5, height: 5)
                    Text("\(project.targetFps) FPS")
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(isActive ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                }
                .padding(.horizontal, 6)
                .padding(.vertical, 2)
                .background(
                    Capsule().fill(isActive ? LumiTheme.chatGptGreen.opacity(0.15) : Color.white.opacity(0.04))
                )
            }

            // Subtitle: Game Engine & Genre
            HStack(spacing: 6) {
                Text(project.archetype.gameGenre)
                    .font(.system(size: 11, weight: .medium))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

                Text("·")
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                Text(project.techStack.primaryFramework)
                    .font(.system(size: 11, weight: .regular))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .lineLimit(1)
            }

            Spacer(minLength: 4)

            // Bottom Actions Bar
            HStack(spacing: 6) {
                // Play Game Action Button
                Button(action: onSelect) {
                    HStack(spacing: 4) {
                        Image(systemName: isActive ? "checkmark.circle.fill" : "play.fill")
                            .font(.system(size: 10, weight: .bold))
                        Text(isActive ? "Playing" : "Play Game")
                            .font(.system(size: 11, weight: .bold))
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
                    Image(systemName: "safari")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .frame(width: 26, height: 26)
                        .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.04)))
                }
                .buttonStyle(.plain)
                .help("Play in Safari / Chrome (http://localhost:\(project.localServerPort))")

                Button(action: revealInFinder) {
                    Image(systemName: "folder")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .frame(width: 26, height: 26)
                        .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.04)))
                }
                .buttonStyle(.plain)
                .help("Reveal Game Code in Finder")

                Button(action: copyUrl) {
                    Image(systemName: showCopiedAlert ? "checkmark" : "doc.on.doc")
                        .font(.system(size: 11))
                        .foregroundColor(showCopiedAlert ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                        .frame(width: 26, height: 26)
                        .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.04)))
                }
                .buttonStyle(.plain)
                .help("Copy Game Server URL")

                Button(action: onDelete) {
                    Image(systemName: "trash")
                        .font(.system(size: 11))
                        .foregroundColor(Color.red.opacity(0.7))
                        .frame(width: 26, height: 26)
                        .background(RoundedRectangle(cornerRadius: 6).fill(Color.red.opacity(0.08)))
                }
                .buttonStyle(.plain)
                .help("Delete Game")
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
