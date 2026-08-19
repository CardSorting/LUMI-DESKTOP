import SwiftUI

public struct CoWorkStep: Identifiable, Hashable {
    public let id: String
    public let title: String
    public let detail: String
    public let icon: String
    public var status: StepStatus

    public enum StepStatus {
        case pending
        case inProgress
        case completed
        case failed
    }

    public init(id: String = UUID().uuidString, title: String, detail: String, icon: String, status: StepStatus = .pending) {
        self.id = id
        self.title = title
        self.detail = detail
        self.icon = icon
        self.status = status
    }
}

/// Claude Co-Work & Codex-inspired real-time Action Ribbon displaying step progression and agent reasoning.
public struct CoWorkActionRibbonView: View {
    @Binding var isExpanded: Bool
    let activeStepTitle: String
    let steps: [CoWorkStep]
    let isGenerating: Bool
    let elapsedTime: String

    @Environment(\.colorScheme) private var colorScheme
    @State private var pulseOpacity: Double = 0.5

    public var body: some View {
        VStack(spacing: 0) {
            // Main Ribbon Bar
            Button(action: {
                withAnimation(LumiTheme.quickSpring) {
                    isExpanded.toggle()
                }
            }) {
                HStack(spacing: 8) {
                    // Animated Agent Pulse Indicator
                    ZStack {
                        Circle()
                            .fill(LumiTheme.chatGptGreen.opacity(pulseOpacity))
                            .frame(width: 18, height: 18)
                            .onAppear {
                                if isGenerating {
                                    withAnimation(.easeInOut(duration: 1.0).repeatForever(autoreverses: true)) {
                                        pulseOpacity = 0.15
                                    }
                                }
                            }

                        Circle()
                            .fill(LumiTheme.chatGptGreen)
                            .frame(width: 8, height: 8)
                    }

                    VStack(alignment: .leading, spacing: 1) {
                        HStack(spacing: 5) {
                            Text(isGenerating ? "CO-WORK AGENT ACTIVE" : "CO-WORK READY")
                                .font(.system(size: 9, weight: .bold, design: .monospaced))
                                .foregroundColor(LumiTheme.chatGptGreen)

                            Text("· \(elapsedTime)")
                                .font(.system(size: 9, design: .monospaced))
                                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                        }

                        Text(activeStepTitle)
                            .font(.system(size: 11, weight: .semibold))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                            .lineLimit(1)
                    }

                    Spacer()

                    // Step Beads
                    HStack(spacing: 4) {
                        ForEach(steps) { step in
                            stepBead(for: step)
                        }
                    }
                    .padding(.trailing, 4)

                    // Expand / Collapse Chevron
                    Image(systemName: isExpanded ? "chevron.up.circle.fill" : "chevron.down.circle")
                        .font(.system(size: 12))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .padding(.horizontal, 10)
                .padding(.vertical, 5)
                .background(
                    RoundedRectangle(cornerRadius: 8, style: .continuous)
                        .fill(colorScheme == .dark ? Color(red: 0.13, green: 0.13, blue: 0.15) : Color(white: 0.95))
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 8, style: .continuous)
                        .stroke(
                            isGenerating ? LumiTheme.chatGptGreen.opacity(0.4) : LumiTheme.border(for: colorScheme),
                            lineWidth: 0.7
                        )
                )
            }
            .buttonStyle(.plain)

            // Collapsible Step Breakdown Drawer
            if isExpanded {
                VStack(alignment: .leading, spacing: 8) {
                    Divider().opacity(0.3).padding(.vertical, 2)

                    ForEach(Array(steps.enumerated()), id: \.element.id) { idx, step in
                        HStack(spacing: 10) {
                            stepStatusIcon(for: step.status)
                                .frame(width: 16)

                            VStack(alignment: .leading, spacing: 1) {
                                Text("Step \(idx + 1): \(step.title)")
                                    .font(.system(size: 11.5, weight: .semibold))
                                    .foregroundColor(step.status == .inProgress ? LumiTheme.chatGptGreen : LumiTheme.textPrimary(for: colorScheme))

                                Text(step.detail)
                                    .font(.system(size: 10.5))
                                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                            }

                            Spacer()

                            if step.status == .inProgress {
                                ProgressView()
                                    .scaleEffect(0.55)
                            }
                        }
                        .padding(.horizontal, 8)
                        .padding(.vertical, 3)
                    }
                }
                .padding(.horizontal, 10)
                .padding(.bottom, 8)
                .background(
                    RoundedRectangle(cornerRadius: 10, style: .continuous)
                        .fill(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(white: 0.97))
                )
            }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 4)
    }

    private func stepBead(for step: CoWorkStep) -> some View {
        ZStack {
            Circle()
                .fill(
                    step.status == .completed ? LumiTheme.chatGptGreen :
                    (step.status == .inProgress ? LumiTheme.lumiElectric :
                    (colorScheme == .dark ? Color.white.opacity(0.15) : Color.black.opacity(0.15)))
                )
                .frame(width: 7, height: 7)

            if step.status == .inProgress {
                Circle()
                    .stroke(LumiTheme.lumiElectric, lineWidth: 1.5)
                    .frame(width: 11, height: 11)
            }
        }
    }

    @ViewBuilder
    private func stepStatusIcon(for status: CoWorkStep.StepStatus) -> some View {
        switch status {
        case .completed:
            Image(systemName: "checkmark.circle.fill")
                .font(.system(size: 12))
                .foregroundColor(LumiTheme.chatGptGreen)
        case .inProgress:
            Image(systemName: "circle.dotted")
                .font(.system(size: 12, weight: .bold))
                .foregroundColor(LumiTheme.lumiElectric)
        case .failed:
            Image(systemName: "xmark.circle.fill")
                .font(.system(size: 12))
                .foregroundColor(.red)
        case .pending:
            Image(systemName: "circle")
                .font(.system(size: 10))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
        }
    }
}
