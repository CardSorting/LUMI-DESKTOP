import SwiftUI

public struct EmptyChatSuggestionsView: View {
    let onSelectPrompt: (String) -> Void
    @Environment(\.colorScheme) private var colorScheme
    @State private var hoveredPromptId: Int? = nil

    private struct QuickPrompt: Identifiable {
        let id: Int
        let title: String
        let description: String
        let icon: String
        let prompt: String
    }

    private let prompts: [QuickPrompt] = [
        QuickPrompt(
            id: 1,
            title: "Build an Application",
            description: "Create a modern web app with interactive UI and live preview",
            icon: "macwindow",
            prompt: "Build a modern responsive web application with dark mode, interactive components, and clean typography."
        ),
        QuickPrompt(
            id: 2,
            title: "Create a Game",
            description: "Scaffold a 2D or 3D game with physics and canvas rendering",
            icon: "gamecontroller",
            prompt: "Create a playable 2D arcade game with smooth player controls, collision detection, and score tracking."
        ),
        QuickPrompt(
            id: 3,
            title: "Analyze & Query Data",
            description: "Explore database schemas, SQL queries, and visual charts",
            icon: "chart.bar",
            prompt: "Build an interactive data dashboard with summary metrics, filterable tables, and charts."
        ),
        QuickPrompt(
            id: 4,
            title: "Architecture & Design",
            description: "Draft technical specs, APIs, and product blueprints",
            icon: "doc.text",
            prompt: "Draft a clean technical architecture specification with API contracts and component breakdown."
        )
    ]

    public var body: some View {
        VStack(spacing: 24) {
            Spacer()

            // Minimalist Logo & Heading
            VStack(spacing: 12) {
                ZStack {
                    Circle()
                        .fill(LumiTheme.chatGptGreen.opacity(0.12))
                        .frame(width: 48, height: 48)

                    Image(systemName: "sparkles")
                        .font(.system(size: 22, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }

                VStack(spacing: 4) {
                    Text("How can I help you today?")
                        .font(.system(size: 20, weight: .semibold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                    Text("Start typing below or pick a topic to begin.")
                        .font(.system(size: 13))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }
            }

            // Clean, Flat 2x2 Prompt Grid
            LazyVGrid(columns: [GridItem(.flexible(), spacing: 10), GridItem(.flexible(), spacing: 10)], spacing: 10) {
                ForEach(prompts) { item in
                    Button(action: { onSelectPrompt(item.prompt) }) {
                        VStack(alignment: .leading, spacing: 4) {
                            HStack(spacing: 6) {
                                Image(systemName: item.icon)
                                    .font(.system(size: 12, weight: .medium))
                                    .foregroundColor(LumiTheme.chatGptGreen)

                                Text(item.title)
                                    .font(.system(size: 12, weight: .semibold))
                                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                            }

                            Text(item.description)
                                .font(.system(size: 11))
                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                .lineLimit(2)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(12)
                        .background(
                            RoundedRectangle(cornerRadius: 8)
                                .fill(colorScheme == .dark ? Color.white.opacity(hoveredPromptId == item.id ? 0.06 : 0.03) : Color.black.opacity(hoveredPromptId == item.id ? 0.04 : 0.02))
                        )
                        .overlay(
                            RoundedRectangle(cornerRadius: 8)
                                .stroke(
                                    hoveredPromptId == item.id ? LumiTheme.chatGptGreen.opacity(0.4) : LumiTheme.border(for: colorScheme),
                                    lineWidth: 0.8
                                )
                        )
                    }
                    .buttonStyle(.plain)
                    .onHover { hovering in
                        hoveredPromptId = hovering ? item.id : nil
                    }
                }
            }
            .frame(maxWidth: 540)

            Spacer()
        }
        .padding(.horizontal, 24)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
    }
}
