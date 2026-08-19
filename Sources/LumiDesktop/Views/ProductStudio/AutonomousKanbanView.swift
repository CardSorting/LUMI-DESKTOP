import SwiftUI

/// Visual real-time Kanban Task Board driven autonomously by DeterministicKanbanEngine.
public struct AutonomousKanbanView: View {
    @ObservedObject var goalService: AutonomousGoalKanbanService
    @Environment(\.colorScheme) private var colorScheme

    public var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            // Header
            HStack {
                HStack(spacing: 8) {
                    Image(systemName: "square.grid.3x3.fill")
                        .font(.system(size: 14, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                    Text("Autonomous Kanban Task DAG")
                        .font(.system(size: 13, weight: .bold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                }

                Spacer()

                Text("\(goalService.tasks.filter { $0.swimlane == .completed }.count)/\(goalService.tasks.count) Tasks Completed")
                    .font(.system(size: 11, weight: .medium, design: .monospaced))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }
            .padding(.horizontal, 14)
            .padding(.top, 10)

            // Swimlanes Grid
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(alignment: .top, spacing: 12) {
                    ForEach([KanbanSwimlane.inProgress, .qaVerification, .backlog, .completed], id: \.self) { lane in
                        swimlaneColumn(for: lane)
                    }
                }
                .padding(.horizontal, 14)
                .padding(.bottom, 12)
            }
        }
        .background(colorScheme == .dark ? Color(red: 0.11, green: 0.11, blue: 0.13) : Color(white: 0.96))
    }

    private func swimlaneColumn(for lane: KanbanSwimlane) -> some View {
        let laneTasks = goalService.tasks.filter { $0.swimlane == lane }

        return VStack(alignment: .leading, spacing: 8) {
            // Swimlane Header
            HStack(spacing: 6) {
                Image(systemName: lane.systemIcon)
                    .font(.system(size: 11))
                    .foregroundColor(Color(hex: lane.badgeColor))

                Text(lane.rawValue)
                    .font(.system(size: 12, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                Spacer()

                Text("\(laneTasks.count)")
                    .font(.system(size: 10, weight: .bold, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .padding(.horizontal, 6)
                    .padding(.vertical, 1.5)
                    .background(Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.05)))
            }
            .padding(.bottom, 2)

            // Cards
            if laneTasks.isEmpty {
                VStack {
                    Text("No tasks")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .frame(maxWidth: .infinity, minHeight: 80)
                .background(
                    RoundedRectangle(cornerRadius: 8)
                        .stroke(LumiTheme.border(for: colorScheme).opacity(0.4), style: StrokeStyle(lineWidth: 1, dash: [4]))
                )
            } else {
                ForEach(laneTasks) { task in
                    taskCard(task: task)
                }
            }
        }
        .frame(width: 220)
        .padding(10)
        .background(
            RoundedRectangle(cornerRadius: 10, style: .continuous)
                .fill(colorScheme == .dark ? Color(red: 0.14, green: 0.14, blue: 0.16) : Color.white)
        )
        .overlay(
            RoundedRectangle(cornerRadius: 10, style: .continuous)
                .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6)
        )
    }

    private func taskCard(task: KanbanTask) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                Text(task.title)
                    .font(.system(size: 12, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .lineLimit(2)

                Spacer()

                if task.isGatePassed {
                    Image(systemName: "checkmark.seal.fill")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }
            }

            Text(task.detail)
                .font(.system(size: 10.5))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                .lineLimit(2)

            HStack {
                Text(task.assignedRole)
                    .font(.system(size: 9.5, weight: .medium))
                    .foregroundColor(LumiTheme.lumiElectric)

                Spacer()

                Text("~\(task.estimatedMinutes)m")
                    .font(.system(size: 9.5, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            }
        }
        .padding(10)
        .background(
            RoundedRectangle(cornerRadius: 8, style: .continuous)
                .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 8, style: .continuous)
                .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6)
        )
    }
}

// Color helper
private extension Color {
    init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&int)
        let a, r, g, b: UInt64
        switch hex.count {
        case 3:
            (a, r, g, b) = (255, (int >> 8) * 17, (int >> 4 & 0xF) * 17, (int & 0xF) * 17)
        case 6:
            (a, r, g, b) = (255, int >> 16, int >> 8 & 0xFF, int & 0xFF)
        default:
            (a, r, g, b) = (255, 16, 163, 127)
        }
        self.init(
            .sRGB,
            red: Double(r) / 255,
            green: Double(g) / 255,
            blue: Double(b) / 255,
            opacity: Double(a) / 255
        )
    }
}
