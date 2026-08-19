import SwiftUI

/// Heads-Up Display showing overall autonomous goal progress, active milestone, and velocity metrics.
public struct GoalProgressHUDView: View {
    let mission: GoalMission
    @Environment(\.colorScheme) private var colorScheme

    public var body: some View {
        HStack(spacing: 14) {
            // Circular Progress Indicator
            ZStack {
                Circle()
                    .stroke(colorScheme == .dark ? Color.white.opacity(0.1) : Color.black.opacity(0.08), lineWidth: 3.5)
                    .frame(width: 32, height: 32)

                Circle()
                    .trim(from: 0, to: CGFloat(mission.completionPercentage))
                    .stroke(
                        LinearGradient(colors: [LumiTheme.chatGptGreen, LumiTheme.lumiElectric], startPoint: .topLeading, endPoint: .bottomTrailing),
                        style: StrokeStyle(lineWidth: 3.5, lineCap: .round)
                    )
                    .rotationEffect(.degrees(-90))
                    .frame(width: 32, height: 32)

                Text("\(Int(mission.completionPercentage * 100))%")
                    .font(.system(size: 9, weight: .bold, design: .monospaced))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
            }

            // Mission Details
            VStack(alignment: .leading, spacing: 2) {
                HStack(spacing: 6) {
                    Text(mission.title)
                        .font(.system(size: 12.5, weight: .bold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                        .lineLimit(1)

                    Text("Autonomous Swarm")
                        .font(.system(size: 9, weight: .bold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                        .padding(.horizontal, 5)
                        .padding(.vertical, 1.5)
                        .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
                }

                if mission.activeMilestoneIndex < mission.milestones.count {
                    Text("Milestone: \(mission.milestones[mission.activeMilestoneIndex])")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .lineLimit(1)
                }
            }

            Spacer()

            // Velocity Score Badge
            HStack(spacing: 4) {
                Image(systemName: "gauge.with.needle")
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.lumiElectric)
                Text("\(Int(mission.velocityScore)) fps")
                    .font(.system(size: 11, weight: .semibold, design: .monospaced))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 4)
            .background(
                Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
            )
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 8)
        .background(
            RoundedRectangle(cornerRadius: 10, style: .continuous)
                .fill(colorScheme == .dark ? Color(red: 0.14, green: 0.14, blue: 0.16) : Color(white: 0.98))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 10, style: .continuous)
                .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.8)
        )
    }
}
