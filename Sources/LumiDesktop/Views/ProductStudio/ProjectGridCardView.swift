import SwiftUI
import AppKit

/// Rich project card component designed for the responsive Array Grid project gallery.
public struct ProjectGridCardView: View {
    let project: ProductProject
    let isActive: Bool
    let onSelect: () -> Void
    let onDelete: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var isHovered: Bool = false
    @State private var copied: Bool = false

    public var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            // Header Bar: Archetype Icon, Name & Active Badge
            HStack(alignment: .top, spacing: 10) {
                ZStack {
                    RoundedRectangle(cornerRadius: 10)
                        .fill(archetypeColor.opacity(0.18))
                        .frame(width: 36, height: 36)

                    Image(systemName: project.archetype.systemIcon)
                        .font(.system(size: 16, weight: .bold))
                        .foregroundColor(archetypeColor)
                }

                VStack(alignment: .leading, spacing: 2) {
                    Text(project.name)
                        .font(.system(size: 14, weight: .bold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                        .lineLimit(1)

                    Text(project.archetype.rawValue)
                        .font(.system(size: 11, weight: .medium))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }

                Spacer()

                if isActive {
                    HStack(spacing: 4) {
                        Circle().fill(LumiTheme.chatGptGreen).frame(width: 6, height: 6)
                        Text("Active")
                            .font(.system(size: 10, weight: .bold))
                            .foregroundColor(LumiTheme.chatGptGreen)
                    }
                    .padding(.horizontal, 8)
                    .padding(.vertical, 3)
                    .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
                    .overlay(Capsule().stroke(LumiTheme.chatGptGreen.opacity(0.3), lineWidth: 0.8))
                }
            }

            // Middle Meta: Slug & Server Port
            VStack(alignment: .leading, spacing: 6) {
                HStack(spacing: 6) {
                    Image(systemName: "folder.fill")
                        .font(.system(size: 10))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    Text(project.slug)
                        .font(.system(size: 11, design: .monospaced))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .lineLimit(1)
                }

                HStack(spacing: 6) {
                    Circle()
                        .fill(Color.emerald500)
                        .frame(width: 6, height: 6)
                    Text("Port \(project.localServerPort)")
                        .font(.system(size: 11, weight: .medium, design: .monospaced))
                        .foregroundColor(Color.emerald400)

                    Spacer()

                    Text("\(project.databaseTables.count) Tables · \(project.endpoints.count) APIs")
                        .font(.system(size: 10))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
            }
            .padding(8)
            .background(
                RoundedRectangle(cornerRadius: 8)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.03) : Color.black.opacity(0.02))
            )

            Divider().opacity(0.3)

            // Bottom Action Dock
            HStack(spacing: 6) {
                Button(action: onSelect) {
                    HStack(spacing: 5) {
                        Image(systemName: isActive ? "checkmark.circle.fill" : "play.fill")
                            .font(.system(size: 10))
                        Text(isActive ? "Current" : "Open")
                            .font(.system(size: 11, weight: .semibold))
                    }
                    .foregroundColor(isActive ? LumiTheme.chatGptGreen : Color.white)
                    .padding(.horizontal, 10)
                    .padding(.vertical, 5)
                    .background(
                        Capsule().fill(isActive ? LumiTheme.chatGptGreen.opacity(0.15) : LumiTheme.chatGptGreen)
                    )
                }
                .buttonStyle(.plain)

                Spacer()

                // Open in Browser
                Button(action: openInBrowser) {
                    Image(systemName: "safari")
                        .font(.system(size: 12))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(5)
                }
                .buttonStyle(.plain)
                .help("Open in Web Browser")

                // Open in Finder
                Button(action: revealInFinder) {
                    Image(systemName: "arrow.up.forward.app")
                        .font(.system(size: 12))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(5)
                }
                .buttonStyle(.plain)
                .help("Reveal in Finder")

                // Copy URL
                Button(action: copyUrl) {
                    Image(systemName: copied ? "checkmark" : "doc.on.doc")
                        .font(.system(size: 11))
                        .foregroundColor(copied ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                        .padding(5)
                }
                .buttonStyle(.plain)
                .help("Copy Local Server URL")

                // Delete
                Button(action: onDelete) {
                    Image(systemName: "trash")
                        .font(.system(size: 11))
                        .foregroundColor(Color.red.opacity(0.7))
                        .padding(5)
                }
                .buttonStyle(.plain)
                .help("Delete Project")
            }
        }
        .padding(14)
        .background(
            RoundedRectangle(cornerRadius: 14)
                .fill(colorScheme == .dark ? Color(red: 0.14, green: 0.14, blue: 0.17) : Color.white)
                .shadow(color: Color.black.opacity(isHovered ? 0.12 : 0.04), radius: isHovered ? 12 : 4, y: isHovered ? 4 : 2)
        )
        .overlay(
            RoundedRectangle(cornerRadius: 14)
                .stroke(
                    isActive ? LumiTheme.chatGptGreen.opacity(0.6) : (isHovered ? LumiTheme.chatGptGreen.opacity(0.3) : Color.white.opacity(colorScheme == .dark ? 0.08 : 0.0)),
                    lineWidth: isActive ? 1.5 : 1.0
                )
        )
        .scaleEffect(isHovered ? 1.015 : 1.0)
        .animation(LumiTheme.quickSpring, value: isHovered)
        .onHover { hover in
            isHovered = hover
        }
    }

    private var archetypeColor: Color {
        switch project.archetype {
        case .fullStackWeb: return Color.blue
        case .game: return Color.purple
        case .apiService: return Color.emerald500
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
        copied = true
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
            copied = false
        }
    }
}

private extension Color {
    static let emerald500 = Color(red: 16/255, green: 185/255, blue: 129/255)
    static let emerald400 = Color(red: 52/255, green: 211/255, blue: 153/255)
}
