import SwiftUI

/// Pill selector for setting reasoning effort level (Low, Medium, High).
public struct ReasoningEffortPill: View {
    @Binding var effort: String
    @Environment(\.colorScheme) private var colorScheme

    public var body: some View {
        Menu {
            Button(action: { effort = "low" }) {
                Label("Low Reasoning (Fastest)", systemImage: effort == "low" ? "checkmark" : "tortoise")
            }
            Button(action: { effort = "medium" }) {
                Label("Medium Reasoning (Balanced)", systemImage: effort == "medium" ? "checkmark" : "brain")
            }
            Button(action: { effort = "high" }) {
                Label("High Reasoning (Deep Planning)", systemImage: effort == "high" ? "checkmark" : "sparkles")
            }
        } label: {
            HStack(spacing: 5) {
                Image(systemName: "brain.head.profile")
                    .font(.system(size: 11, weight: .semibold))
                    .foregroundColor(LumiTheme.lumiIndigo)

                Text(effort.capitalized)
                    .font(.system(size: 11, weight: .medium))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 4)
            .background(
                Capsule().fill(LumiTheme.lumiIndigo.opacity(0.12))
            )
        }
        .menuStyle(.borderlessButton)
        .fixedSize()
    }
}
