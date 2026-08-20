import SwiftUI
import AppKit

public enum TimelineViewportMode: String, CaseIterable {
    case visualFlow = "Activity Flow"
    case terminalViewport = "CLI Terminal Viewport"

    public var icon: String {
        switch self {
        case .visualFlow: return "waveform.path.ecg"
        case .terminalViewport: return "terminal.fill"
        }
    }
}

/// Transparent CLI-Style Agent Execution Viewport & Activity Timeline.
/// Displays live elapsed ticking timers, interactive terminal logs, stage pipeline, and 1-click follow-up chips.
public struct AgentActivityTimelineView: View {
    let activities: [AgentActivityItem]
    let rawTerminalLog: [String]
    let isStreaming: Bool
    let modelName: String?
    let durationMs: Double?
    let elapsedSeconds: Double?
    let previewUrl: String?
    let followUpSuggestions: [String]
    let onSelectSuggestion: (String) -> Void
    let onOpenPreview: (() -> Void)?

    @Environment(\.colorScheme) private var colorScheme
    @State private var isExpanded: Bool = true
    @State private var viewportMode: TimelineViewportMode = .visualFlow
    @State private var liveTimerSeconds: Double = 0.0
    @State private var timerSubscription: Timer? = nil

    private var displayElapsedText: String {
        if isStreaming {
            let s = max(liveTimerSeconds, elapsedSeconds ?? 0)
            return String(format: "Working (%.1fs)", s)
        } else if let dur = durationMs {
            if dur >= 1000 {
                return String(format: "Done in %.2fs", dur / 1000.0)
            } else {
                return String(format: "Done in %.1fms", dur)
            }
        } else if let s = elapsedSeconds {
            return String(format: "Done in %.2fs", s)
        } else {
            return "Completed"
        }
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            // Master Header Bar with live elapsed timer
            headerBar

            // Pipeline Stage Flow (Think -> Plan -> Write -> Verify -> Ready)
            pipelineStageRow
                .padding(.horizontal, 12)
                .padding(.vertical, 8)

            // Preview Highlight Card (if active)
            if let url = previewUrl, !url.isEmpty {
                previewHighlightCard(url: url)
                    .padding(.horizontal, 10)
                    .padding(.bottom, 6)
            }

            // Expandable Viewport Drawer (Visual Flow or CLI Terminal Stream)
            if isExpanded {
                Divider().opacity(0.2)
                    .padding(.horizontal, 10)

                // Mode Switcher Toolbar
                modeSwitcherToolbar
                    .padding(.horizontal, 12)
                    .padding(.top, 6)
                    .padding(.bottom, 4)

                if viewportMode == .visualFlow {
                    visualActivityFlowView
                        .padding(.horizontal, 12)
                        .padding(.bottom, 8)
                } else {
                    cliTerminalStreamView
                        .padding(.horizontal, 10)
                        .padding(.bottom, 8)
                }
            }

            // Follow-Up Action Chips (upon turn completion)
            if !followUpSuggestions.isEmpty && !isStreaming {
                Divider().opacity(0.2)
                    .padding(.horizontal, 10)

                followUpChipsSection
                    .padding(.horizontal, 10)
                    .padding(.vertical, 8)
            }
        }
        .appleGlassCard(cornerRadius: 12, isHovered: isStreaming, accentColor: isStreaming ? LumiTheme.chatGptGreen : nil)
        .overlay(
            RoundedRectangle(cornerRadius: 12)
                .stroke(
                    isStreaming ? LumiTheme.chatGptGreen.opacity(0.5) : (colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.06)),
                    lineWidth: isStreaming ? 1.2 : 0.8
                )
        )
        .onAppear {
            if isStreaming {
                startLiveTimer()
            }
        }
        .onChange(of: isStreaming) { _, streaming in
            if streaming {
                startLiveTimer()
            } else {
                stopLiveTimer()
            }
        }
        .onDisappear {
            stopLiveTimer()
        }
    }

    // MARK: - Header Bar

    private var headerBar: some View {
        HStack(spacing: 8) {
            // Pulsing Live Engine Emblem
            ZStack {
                Circle()
                    .fill(isStreaming ? LumiTheme.lumiElectric : LumiTheme.chatGptGreen)
                    .frame(width: 8, height: 8)
                if isStreaming {
                    Circle()
                        .stroke(LumiTheme.lumiElectric, lineWidth: 1.5)
                        .frame(width: 14, height: 14)
                }
            }

            Text("✦ LUMI CLI AGENT VIEWPORT")
                .font(.system(size: 11, weight: .bold, design: .monospaced))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Text("·")
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            // Live Elapsed Timer Badge
            HStack(spacing: 4) {
                if isStreaming {
                    Image(systemName: "timer")
                        .font(.system(size: 10))
                        .foregroundColor(LumiTheme.lumiElectric)
                    Text(displayElapsedText)
                        .font(.system(size: 11, weight: .bold, design: .monospaced))
                        .foregroundColor(LumiTheme.lumiElectric)
                } else {
                    Image(systemName: "checkmark.circle.fill")
                        .font(.system(size: 10))
                        .foregroundColor(LumiTheme.chatGptGreen)
                    Text(displayElapsedText)
                        .font(.system(size: 10.5, weight: .semibold, design: .monospaced))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }
            }
            .padding(.horizontal, 7)
            .padding(.vertical, 2.5)
            .background(
                Capsule().fill(isStreaming ? LumiTheme.lumiElectric.opacity(0.15) : LumiTheme.chatGptGreen.opacity(0.12))
            )

            if let model = modelName {
                Text("·")
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                Text(model)
                    .font(.system(size: 10, weight: .medium, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            }

            Spacer()

            // Collapse/Expand Button
            Button(action: {
                withAnimation(LumiTheme.quickSpring) {
                    isExpanded.toggle()
                }
            }) {
                HStack(spacing: 4) {
                    Text(isExpanded ? "Hide Viewport" : "Show Viewport")
                        .font(.system(size: 10, weight: .medium))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    Image(systemName: isExpanded ? "chevron.up" : "chevron.down")
                        .font(.system(size: 9, weight: .bold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .padding(.horizontal, 6)
                .padding(.vertical, 3)
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 12)
        .padding(.vertical, 8)
    }

    // MARK: - Pipeline Stage Row (Think -> Plan -> Write -> Verify -> Ready)

    private var pipelineStageRow: some View {
        HStack(spacing: 4) {
            Text("Stage:")
                .font(.system(size: 10, weight: .bold, design: .monospaced))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            stagePill(title: "Think", isDone: isStageDone("thinking"), isActive: isStageActive("thinking"))
            arrowSeparator
            stagePill(title: "Plan", isDone: isStageDone("planning"), isActive: isStageActive("planning"))
            arrowSeparator
            stagePill(title: "Write", isDone: isStageDone("writing"), isActive: isStageActive("writing"))
            arrowSeparator
            stagePill(title: "Verify", isDone: isStageDone("verifying"), isActive: isStageActive("verifying"))
            arrowSeparator
            stagePill(title: "Ready", isDone: !isStreaming, isActive: false)

            Spacer()
        }
    }

    private func stagePill(title: String, isDone: Bool, isActive: Bool) -> some View {
        HStack(spacing: 3) {
            if isDone {
                Image(systemName: "checkmark")
                    .font(.system(size: 8, weight: .bold))
                    .foregroundColor(LumiTheme.chatGptGreen)
            } else if isActive {
                Circle()
                    .fill(LumiTheme.lumiElectric)
                    .frame(width: 5, height: 5)
            }

            Text(title)
                .font(.system(size: 10, weight: (isActive || isDone) ? .bold : .regular))
        }
        .foregroundColor(
            isDone ? LumiTheme.chatGptGreen :
            (isActive ? LumiTheme.lumiElectric : LumiTheme.textTertiary(for: colorScheme))
        )
        .padding(.horizontal, 6)
        .padding(.vertical, 2.5)
        .background(
            RoundedRectangle(cornerRadius: 4)
                .fill(
                    isDone ? LumiTheme.chatGptGreen.opacity(0.12) :
                    (isActive ? LumiTheme.lumiElectric.opacity(0.15) : Color.clear)
                )
        )
    }

    private var arrowSeparator: some View {
        Text("→")
            .font(.system(size: 9, weight: .bold))
            .foregroundColor(LumiTheme.textTertiary(for: colorScheme).opacity(0.5))
    }

    private func isStageDone(_ phase: String) -> Bool {
        if !isStreaming { return true }
        return activities.contains(where: { $0.phase == phase && $0.status == "completed" })
    }

    private func isStageActive(_ phase: String) -> Bool {
        if !isStreaming { return false }
        return activities.last?.phase == phase && activities.last?.status == "in_progress"
    }

    // MARK: - Mode Switcher Toolbar

    private var modeSwitcherToolbar: some View {
        HStack(spacing: 6) {
            ForEach(TimelineViewportMode.allCases, id: \.self) { mode in
                Button(action: {
                    withAnimation(LumiTheme.quickSpring) {
                        viewportMode = mode
                    }
                }) {
                    HStack(spacing: 4) {
                        Image(systemName: mode.icon)
                            .font(.system(size: 9.5))
                        Text(mode.rawValue)
                            .font(.system(size: 10, weight: viewportMode == mode ? .bold : .medium))
                    }
                    .foregroundColor(viewportMode == mode ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                    .padding(.horizontal, 8)
                    .padding(.vertical, 3.5)
                    .background(
                        RoundedRectangle(cornerRadius: 5)
                            .fill(viewportMode == mode ? LumiTheme.chatGptGreen.opacity(0.12) : Color.clear)
                    )
                }
                .buttonStyle(.plain)
            }

            Spacer()

            Text("\(activities.count) operations")
                .font(.system(size: 9.5, design: .monospaced))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
        }
    }

    // MARK: - Visual Activity Flow View

    private var visualActivityFlowView: some View {
        VStack(alignment: .leading, spacing: 6) {
            ForEach(activities) { act in
                HStack(spacing: 8) {
                    Image(systemName: act.icon)
                        .font(.system(size: 11))
                        .foregroundColor(
                            act.status == "completed" ? LumiTheme.chatGptGreen :
                            (act.status == "failed" ? .red : LumiTheme.lumiElectric)
                        )
                        .frame(width: 16)

                    VStack(alignment: .leading, spacing: 1) {
                        Text(act.message)
                            .font(.system(size: 11.5, weight: .medium))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                        if let det = act.detail, !det.isEmpty {
                            Text(det)
                                .font(.system(size: 10, design: .monospaced))
                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        }
                    }

                    Spacer()

                    if act.elapsedMs > 0 {
                        Text("\(String(format: "%.1f", act.elapsedMs))ms")
                            .font(.system(size: 9.5, design: .monospaced))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }

                    if act.status == "in_progress" {
                        ProgressView()
                            .scaleEffect(0.5)
                    } else if act.status == "completed" {
                        Image(systemName: "checkmark")
                            .font(.system(size: 9, weight: .bold))
                            .foregroundColor(LumiTheme.chatGptGreen)
                    }
                }
                .padding(.vertical, 2)
            }

            if isStreaming && activities.isEmpty {
                HStack(spacing: 8) {
                    ProgressView()
                        .scaleEffect(0.6)
                    Text("Analyzing prompt and decomposing game tasks...")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }
                .padding(.vertical, 4)
            }
        }
    }

    // MARK: - CLI Terminal Stream View (Console Viewport)

    private var cliTerminalStreamView: some View {
        VStack(alignment: .leading, spacing: 3) {
            // Terminal Header Bar
            HStack(spacing: 6) {
                HStack(spacing: 4) {
                    Circle().fill(Color.red.opacity(0.8)).frame(width: 7, height: 7)
                    Circle().fill(Color.yellow.opacity(0.8)).frame(width: 7, height: 7)
                    Circle().fill(Color.green.opacity(0.8)).frame(width: 7, height: 7)
                }

                Text("lumi-cli-agent // stdout stream")
                    .font(.system(size: 9.5, design: .monospaced))
                    .foregroundColor(Color.gray)

                Spacer()

                Text("60 FPS")
                    .font(.system(size: 9, weight: .bold, design: .monospaced))
                    .foregroundColor(LumiTheme.chatGptGreen)
            }
            .padding(.horizontal, 8)
            .padding(.top, 6)
            .padding(.bottom, 2)

            Divider().opacity(0.15)

            // Terminal lines
            ScrollView {
                VStack(alignment: .leading, spacing: 2) {
                    if rawTerminalLog.isEmpty {
                        ForEach(activities) { act in
                            HStack(alignment: .top, spacing: 4) {
                                Text(">")
                                    .foregroundColor(LumiTheme.chatGptGreen)
                                Text("[\(act.phase)]")
                                    .foregroundColor(LumiTheme.lumiElectric)
                                Text(act.message)
                                    .foregroundColor(Color(white: 0.85))
                                if let det = act.detail {
                                    Text("· \(det)")
                                        .foregroundColor(Color.gray)
                                }
                            }
                            .font(.system(size: 10.5, design: .monospaced))
                        }
                    } else {
                        ForEach(Array(rawTerminalLog.enumerated()), id: \.offset) { _, line in
                            Text(line)
                                .font(.system(size: 10.5, design: .monospaced))
                                .foregroundColor(Color(white: 0.9))
                        }
                    }

                    if isStreaming {
                        HStack(spacing: 4) {
                            Text(">")
                                .foregroundColor(LumiTheme.lumiElectric)
                            Text("● executing task graph...")
                                .foregroundColor(LumiTheme.lumiElectric)
                                .font(.system(size: 10.5, design: .monospaced))
                        }
                    }
                }
                .padding(8)
                .frame(maxWidth: .infinity, alignment: .leading)
            }
            .frame(maxHeight: 140)
        }
        .background(Color(red: 0.05, green: 0.05, blue: 0.07))
        .cornerRadius(8)
        .overlay(
            RoundedRectangle(cornerRadius: 8)
                .stroke(Color.white.opacity(0.1), lineWidth: 0.7)
        )
    }

    // MARK: - Preview Highlight Card

    private func previewHighlightCard(url: String) -> some View {
        HStack(spacing: 8) {
            Image(systemName: "globe")
                .font(.system(size: 12, weight: .bold))
                .foregroundColor(LumiTheme.chatGptGreen)

            VStack(alignment: .leading, spacing: 1) {
                Text("Live Game Preview Ready")
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                Text(url)
                    .font(.system(size: 10, design: .monospaced))
                    .foregroundColor(LumiTheme.chatGptGreen)
            }

            Spacer()

            if let openPrev = onOpenPreview {
                Button(action: openPrev) {
                    HStack(spacing: 4) {
                        Image(systemName: "play.fill")
                        Text("Play in Studio")
                    }
                    .font(.system(size: 10.5, weight: .bold))
                    .foregroundColor(.white)
                    .padding(.horizontal, 9)
                    .padding(.vertical, 4)
                    .background(Capsule().fill(LumiTheme.chatGptGreen))
                }
                .buttonStyle(.plain)
            }

            if let parsed = URL(string: url) {
                Button(action: { NSWorkspace.shared.open(parsed) }) {
                    Image(systemName: "safari")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(5)
                        .background(RoundedRectangle(cornerRadius: 5).fill(Color.white.opacity(0.06)))
                }
                .buttonStyle(.plain)
                .help("Open in browser")
            }
        }
        .padding(.horizontal, 10)
        .padding(.vertical, 6)
        .background(
            RoundedRectangle(cornerRadius: 8)
                .fill(LumiTheme.chatGptGreen.opacity(0.08))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 8)
                .stroke(LumiTheme.chatGptGreen.opacity(0.25), lineWidth: 0.8)
        )
    }

    // MARK: - Follow-Up Chips Section

    private var followUpChipsSection: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack(spacing: 4) {
                Image(systemName: "lightbulb.fill")
                    .font(.system(size: 10))
                    .foregroundColor(LumiTheme.lumiAmber)
                Text("SUGGESTED NEXT STEPS")
                    .font(.system(size: 9.5, weight: .bold, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            }

            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 6) {
                    ForEach(followUpSuggestions, id: \.self) { sug in
                        Button(action: { onSelectSuggestion(sug) }) {
                            HStack(spacing: 4) {
                                Image(systemName: "arrow.up.right.circle.fill")
                                    .font(.system(size: 10))
                                    .foregroundColor(LumiTheme.chatGptGreen)
                                Text(sug)
                                    .font(.system(size: 11, weight: .medium))
                                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                            }
                            .padding(.horizontal, 9)
                            .padding(.vertical, 4.5)
                            .background(
                                RoundedRectangle(cornerRadius: 6)
                                    .fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.04))
                            )
                            .overlay(
                                RoundedRectangle(cornerRadius: 6)
                                    .stroke(LumiTheme.chatGptGreen.opacity(0.2), lineWidth: 0.6)
                            )
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
        }
    }

    // MARK: - Live Timer

    private func startLiveTimer() {
        stopLiveTimer()
        liveTimerSeconds = 0.0
        timerSubscription = Timer.scheduledTimer(withTimeInterval: 0.1, repeats: true) { _ in
            Task { @MainActor in
                self.liveTimerSeconds += 0.1
            }
        }
    }

    private func stopLiveTimer() {
        timerSubscription?.invalidate()
        timerSubscription = nil
    }
}
