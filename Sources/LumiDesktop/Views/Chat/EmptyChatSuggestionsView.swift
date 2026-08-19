import SwiftUI

public struct PromptStarter: Identifiable {
    public let id = UUID()
    public let title: String
    public let subtitle: String
    public let icon: String
    public let prompt: String
}

/// Renders the ChatGPT-styled hero empty state with clickable prompt suggestion cards.
public struct EmptyChatSuggestionsView: View {
    let onSelectPrompt: (String) -> Void
    @Environment(\.colorScheme) private var colorScheme

    private let starters: [PromptStarter] = [
        PromptStarter(
            title: "Inspect Architecture",
            subtitle: "Explain 3-tier monolith & zero-GC arena memory",
            icon: "cpu",
            prompt: "Explain the LUMI 3-tier architecture and zero-GC memory allocator."
        ),
        PromptStarter(
            title: "Explore BroccoliDB",
            subtitle: "View snapshot frames and $O(1)$ state rewind",
            icon: "cylinder.split.1x2",
            prompt: "How does BroccoliDB manage deterministic snapshot frames and rollback?"
        ),
        PromptStarter(
            title: "Run System Doctor",
            subtitle: "Audit permissions, OAuth, and subsystem health",
            icon: "stethoscope",
            prompt: "/doctor"
        ),
        PromptStarter(
            title: "Run Benchmarks",
            subtitle: "Measure turn tick latency & frames per second",
            icon: "gauge.with.needle",
            prompt: "/benchmark"
        )
    ]

    public var body: some View {
        VStack(spacing: 24) {
            Spacer()

            // Hero Emblem & Title
            VStack(spacing: 12) {
                Circle()
                    .fill(
                        LinearGradient(
                            colors: [LumiTheme.chatGptGreen, LumiTheme.lumiElectric],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                    )
                    .frame(width: 54, height: 54)
                    .overlay(
                        Image(systemName: "sparkles")
                            .font(.system(size: 26, weight: .bold))
                            .foregroundColor(.white)
                    )
                    .shadow(color: LumiTheme.chatGptGreen.opacity(0.4), radius: 10, x: 0, y: 4)

                Text("Where should we begin?")
                    .font(.system(size: 22, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
            }

            // 2x2 Grid of Prompt Starters
            LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                ForEach(starters) { starter in
                    Button(action: { onSelectPrompt(starter.prompt) }) {
                        HStack(alignment: .top, spacing: 12) {
                            Image(systemName: starter.icon)
                                .font(.system(size: 16, weight: .semibold))
                                .foregroundColor(LumiTheme.chatGptGreen)
                                .frame(width: 28, height: 28)
                                .background(
                                    Circle()
                                        .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                                )

                            VStack(alignment: .leading, spacing: 2) {
                                Text(starter.title)
                                    .font(.system(size: 13, weight: .semibold))
                                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                                Text(starter.subtitle)
                                    .font(.system(size: 11))
                                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                    .lineLimit(2)
                            }
                            Spacer()
                        }
                        .padding(12)
                        .background(
                            RoundedRectangle(cornerRadius: 12, style: .continuous)
                                .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.white)
                        )
                        .overlay(
                            RoundedRectangle(cornerRadius: 12, style: .continuous)
                                .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.8)
                        )
                    }
                    .buttonStyle(.plain)
                }
            }
            .frame(maxWidth: 580)

            Spacer()
        }
        .padding(.horizontal, 24)
    }
}
