import SwiftUI

public struct PaletteCommand: Identifiable {
    public let id = UUID()
    public let title: String
    public let subtitle: String
    public let icon: String
    public let actionPrompt: String
}

/// Command palette (`Cmd+K`) for rapid slash command search and trigger.
public struct CommandPaletteView: View {
    let onSelectCommand: (String) -> Void
    let onClose: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var query: String = ""

    private let commands: [PaletteCommand] = [
        PaletteCommand(title: "Live Voice & Karaoke Room (/voice)", subtitle: "Talk with microphone & word-by-word karaoke speech", icon: "waveform.and.mic", actionPrompt: "VOICE_ROOM"),
        PaletteCommand(title: "New Chat", subtitle: "Start a fresh conversation transcript (⌘N)", icon: "plus.bubble", actionPrompt: "NEW_CHAT"),
        PaletteCommand(title: "Projects Gallery", subtitle: "Browse and launch polyglot projects array (⌘⇧P)", icon: "square.grid.2x2.fill", actionPrompt: "PROJECTS_GALLERY"),
        PaletteCommand(title: "Sync Engine from NPM (/sync-engine)", subtitle: "Update lumi-joy to latest from registry", icon: "icloud.and.arrow.down.fill", actionPrompt: "/sync-engine"),
        PaletteCommand(title: "Check Engine Updates (/updates)", subtitle: "Check NPM registry for latest lumi-joy release", icon: "arrow.triangle.2.circlepath", actionPrompt: "/updates"),
        PaletteCommand(title: "Run System Doctor (/doctor)", subtitle: "Subsystem health and diagnostic audit", icon: "stethoscope", actionPrompt: "/doctor"),
        PaletteCommand(title: "Run Benchmarks (/benchmark)", subtitle: "Engine latency and frames per second", icon: "gauge.with.needle", actionPrompt: "/benchmark"),
        PaletteCommand(title: "Rewind State (/rewind)", subtitle: "Instant $O(1)$ state rollback to previous frame", icon: "arrow.uturn.backward", actionPrompt: "/rewind"),
        PaletteCommand(title: "Model Browser & Frontier Catalog (/models)", subtitle: "Browse 300+ frontier models and configure API keys (⌘M)", icon: "cpu.fill", actionPrompt: "MODELS_CATALOG"),
        PaletteCommand(title: "Help & Commands (/help)", subtitle: "Interactive slash commands reference", icon: "questionmark.circle", actionPrompt: "/help"),
        PaletteCommand(title: "Clear Conversation (/clear)", subtitle: "Wipe active messages and reset frame index", icon: "trash", actionPrompt: "/clear")
    ]

    public var body: some View {
        VStack(spacing: 0) {
            // Search Field
            HStack(spacing: 10) {
                Image(systemName: "magnifyingglass")
                    .font(.system(size: 14))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                TextField("Type a command or slash action...", text: $query)
                    .textFieldStyle(.plain)
                    .font(.system(size: 14))

                Button("Esc", action: onClose)
                    .font(.system(size: 10, weight: .bold, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .buttonStyle(.plain)
            }
            .padding(14)
            .background(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))

            Divider().opacity(0.3)

            // Filtered Command List
            ScrollView {
                VStack(spacing: 4) {
                    ForEach(filteredCommands) { cmd in
                        Button(action: {
                            onSelectCommand(cmd.actionPrompt)
                            onClose()
                        }) {
                            HStack(spacing: 12) {
                                Image(systemName: cmd.icon)
                                    .font(.system(size: 14))
                                    .foregroundColor(LumiTheme.chatGptGreen)
                                    .frame(width: 24)

                                VStack(alignment: .leading, spacing: 2) {
                                    Text(cmd.title)
                                        .font(.system(size: 13, weight: .medium))
                                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                                    Text(cmd.subtitle)
                                        .font(.system(size: 11))
                                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                }

                                Spacer()
                            }
                            .padding(.horizontal, 12)
                            .padding(.vertical, 8)
                            .background(
                                RoundedRectangle(cornerRadius: 6, style: .continuous)
                                    .fill(Color.clear)
                            )
                        }
                        .buttonStyle(.plain)
                    }
                }
                .padding(8)
            }
        }
        .frame(width: 480, height: 320)
        .background(colorScheme == .dark ? Color(red: 0.14, green: 0.14, blue: 0.16) : Color.white)
        .cornerRadius(12)
        .shadow(color: Color.black.opacity(0.4), radius: 20, x: 0, y: 8)
    }

    private var filteredCommands: [PaletteCommand] {
        if query.isEmpty {
            return commands
        } else {
            return commands.filter {
                $0.title.localizedCaseInsensitiveContains(query) ||
                $0.subtitle.localizedCaseInsensitiveContains(query) ||
                $0.actionPrompt.localizedCaseInsensitiveContains(query)
            }
        }
    }
}
