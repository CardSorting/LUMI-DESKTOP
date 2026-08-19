import SwiftUI
import AppKit

/// Individual Project Card in the Responsive Array Grid with Rich Actions Dock, Difficulty Badge, and Game Indicators.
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
            // Top Bar: Archetype Icon Pill + Difficulty Pill + Active Badge
            HStack(spacing: 6) {
                // Archetype Badge
                HStack(spacing: 5) {
                    Image(systemName: project.archetype.systemIcon)
                        .font(.system(size: 11, weight: .semibold))
                    Text(project.archetype.rawValue)
                        .font(.system(size: 10, weight: .bold))
                }
                .foregroundColor(archetypeColor)
                .padding(.horizontal, 7)
                .padding(.vertical, 3)
                .background(Capsule().fill(archetypeColor.opacity(0.12)))
                .overlay(Capsule().stroke(archetypeColor.opacity(0.3), lineWidth: 0.8))

                // Difficulty Pill
                difficultyBadge(project.techStack.difficulty)

                Spacer()

                // Active Indicator Badge
                if isActive {
                    HStack(spacing: 4) {
                        Circle().fill(LumiTheme.chatGptGreen).frame(width: 6, height: 6)
                        Text("ACTIVE")
                            .font(.system(size: 9, weight: .black))
                            .foregroundColor(LumiTheme.chatGptGreen)
                    }
                    .padding(.horizontal, 6)
                    .padding(.vertical, 2.5)
                    .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.15)))
                } else {
                    // Port indicator
                    Text(":\(project.localServerPort)")
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
            }

            // Project Title & Vision
            VStack(alignment: .leading, spacing: 3) {
                Text(project.name)
                    .font(.system(size: 14, weight: .bold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .lineLimit(1)

                Text(project.slug)
                    .font(.system(size: 11, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .lineLimit(1)
            }

            // Tech Stack Badge Pill
            HStack(spacing: 4) {
                Image(systemName: project.archetype.isGameEngine ? "gamecontroller.fill" : "cpu")
                    .font(.system(size: 9))
                Text(project.techStack.primaryFramework)
                    .font(.system(size: 10, weight: .medium))
            }
            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            .padding(.horizontal, 6)
            .padding(.vertical, 2.5)
            .background(
                RoundedRectangle(cornerRadius: 4)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
            )

            // Architecture Metrics Pill Bar
            HStack(spacing: 12) {
                if project.archetype.isGameEngine {
                    HStack(spacing: 4) {
                        Circle().fill(LumiTheme.chatGptGreen).frame(width: 5, height: 5)
                        Text("60 FPS Canvas")
                            .font(.system(size: 10, weight: .medium))
                    }
                } else {
                    HStack(spacing: 4) {
                        Image(systemName: "network")
                            .font(.system(size: 9))
                        Text("\(project.endpoints.count) APIs")
                            .font(.system(size: 10, weight: .medium))
                    }
                }

                HStack(spacing: 4) {
                    Image(systemName: "tablecells")
                        .font(.system(size: 9))
                    Text("\(project.databaseTables.count) Tables")
                        .font(.system(size: 10, weight: .medium))
                }

                Spacer()

                Text("v\(project.currentVersion).0")
                    .font(.system(size: 10, weight: .bold, design: .monospaced))
                    .foregroundColor(LumiTheme.chatGptGreen)
            }
            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

            Divider().opacity(0.3)

            // Bottom Actions Dock (Switch, Browser, Finder, Delete)
            HStack(spacing: 6) {
                // Primary Play / Launch Button
                Button(action: onSelect) {
                    HStack(spacing: 4) {
                        Image(systemName: isActive ? "checkmark.circle.fill" : (project.archetype.isGameEngine ? "play.fill" : "bolt.fill"))
                            .font(.system(size: 10, weight: .bold))
                        Text(isActive ? "Loaded" : (project.archetype.isGameEngine ? "Play Now" : "Launch"))
                            .font(.system(size: 11, weight: .bold))
                    }
                    .foregroundColor(isActive ? LumiTheme.chatGptGreen : Color.white)
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 5)
                    .background(
                        RoundedRectangle(cornerRadius: 6)
                            .fill(isActive ? LumiTheme.chatGptGreen.opacity(0.15) : LumiTheme.chatGptGreen)
                    )
                }
                .buttonStyle(.plain)

                // Open in External Browser
                Button(action: openInBrowser) {
                    Image(systemName: "globe")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .frame(width: 26, height: 26)
                        .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                }
                .buttonStyle(.plain)
                .help("Open in Web Browser (http://localhost:\(project.localServerPort))")

                // Open in Finder
                Button(action: revealInFinder) {
                    Image(systemName: "folder")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .frame(width: 26, height: 26)
                        .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                }
                .buttonStyle(.plain)
                .help("Reveal in macOS Finder")

                // Copy URL
                Button(action: copyUrl) {
                    Image(systemName: showCopiedAlert ? "checkmark" : "doc.on.doc")
                        .font(.system(size: 11))
                        .foregroundColor(showCopiedAlert ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                        .frame(width: 26, height: 26)
                        .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                }
                .buttonStyle(.plain)
                .help("Copy Local Port URL")

                // Delete Button
                Button(action: onDelete) {
                    Image(systemName: "trash")
                        .font(.system(size: 11))
                        .foregroundColor(Color.red.opacity(0.8))
                        .frame(width: 26, height: 26)
                        .background(RoundedRectangle(cornerRadius: 6).fill(Color.red.opacity(0.1)))
                }
                .buttonStyle(.plain)
                .help("Delete and Wipe Project Files")
            }
        }
        .padding(14)
        .background(
            RoundedRectangle(cornerRadius: 12)
                .fill(colorScheme == .dark ? Color(red: 0.13, green: 0.13, blue: 0.16) : Color.white)
        )
        .overlay(
            RoundedRectangle(cornerRadius: 12)
                .stroke(isActive ? LumiTheme.chatGptGreen.opacity(0.6) : (isHovered ? Color.white.opacity(0.2) : Color.clear), lineWidth: isActive ? 1.4 : 1.0)
        )
        .shadow(color: Color.black.opacity(colorScheme == .dark ? 0.3 : 0.05), radius: 6, x: 0, y: 3)
        .scaleEffect(isHovered ? 1.015 : 1.0)
        .animation(LumiTheme.quickSpring, value: isHovered)
        .onHover { hover in
            isHovered = hover
        }
    }

    private func difficultyBadge(_ diff: ProductDifficultyLevel) -> some View {
        let color = colorForDifficulty(diff)
        return HStack(spacing: 3) {
            Circle()
                .fill(color)
                .frame(width: 5, height: 5)
            Text(diff.rawValue)
                .font(.system(size: 9, weight: .semibold))
                .foregroundColor(color)
        }
        .padding(.horizontal, 6)
        .padding(.vertical, 2.5)
        .background(Capsule().fill(color.opacity(0.12)))
    }

    private func colorForDifficulty(_ diff: ProductDifficultyLevel) -> Color {
        switch diff {
        case .beginner: return LumiTheme.chatGptGreen
        case .intermediate: return Color.orange
        case .advanced: return Color.purple
        }
    }

    private var archetypeColor: Color {
        switch project.archetype {
        case .raylibCpp: return Color.red
        case .godotWeb: return Color.blue
        case .phaserGame: return Color.indigo
        case .kaboomGame: return Color.green
        case .pixiJs: return Color.cyan
        case .babylon3d: return Color.teal
        case .game3d: return Color.teal
        case .arcade2d: return Color.pink
        case .fullStackWeb: return Color.blue
        case .reactApp: return Color.cyan
        case .vueApp: return Color.green
        case .pythonDataScience: return Color.indigo
        case .localAiMl: return Color.purple
        case .sqliteDatabase: return Color.orange
        case .graphQLApi: return Color.pink
        case .apiService: return LumiTheme.chatGptGreen
        case .dataDashboard: return Color.orange
        case .automationBot: return Color.cyan
        case .desktopTool: return Color.indigo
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
