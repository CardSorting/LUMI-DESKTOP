import SwiftUI

/// Inspector panel displaying deterministic $O(1)$ engine snapshots, BroccoliDB memory facts, and VFS diffs.
public struct SnapshotInspectorView: View {
    @ObservedObject var bridge: LumiBridgeService
    let sessionId: String
    let onClose: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var selectedTab: Int = 0
    @State private var factSearchQuery: String = ""
    @State private var selectedScrubFrame: Double = 0.0

    public var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            // Header
            HStack {
                HStack(spacing: 8) {
                    Image(systemName: "clock.arrow.circlepath")
                        .font(.system(size: 14, weight: .semibold))
                        .foregroundColor(LumiTheme.lumiElectric)
                    Text("Time Travel Snapshot Inspector")
                        .font(.system(size: 13, weight: .bold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                }

                Spacer()

                Button(action: onClose) {
                    Image(systemName: "xmark")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .buttonStyle(.plain)
            }
            .padding(14)
            .background(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))

            Divider().opacity(0.4)

            // Interactive Frame Scrubber Bar (if multiple snapshots exist)
            if bridge.snapshotHistory.count > 1 {
                VStack(alignment: .leading, spacing: 4) {
                    HStack {
                        Text("TIMELINE SCRUBBER")
                            .font(.system(size: 9, weight: .bold))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                        Spacer()

                        Text("Frame #\(Int(selectedScrubFrame)) of \(bridge.snapshotHistory.count - 1)")
                            .font(.system(size: 9.5, weight: .semibold, design: .monospaced))
                            .foregroundColor(LumiTheme.lumiElectric)
                    }

                    Slider(value: $selectedScrubFrame, in: 0...Double(max(1, bridge.snapshotHistory.count - 1)), step: 1)
                        .accentColor(LumiTheme.lumiElectric)
                        .onChange(of: selectedScrubFrame) { _, newFrame in
                            let idx = Int(newFrame)
                            if idx < bridge.snapshotHistory.count {
                                let targetSnap = bridge.snapshotHistory[idx]
                                bridge.rewindToSnapshot(snapshot: targetSnap, sessionId: sessionId)
                            }
                        }
                }
                .padding(.horizontal, 14)
                .padding(.vertical, 8)
                .background(colorScheme == .dark ? Color.black.opacity(0.2) : Color.black.opacity(0.03))

                Divider().opacity(0.3)
            }

            // Segmented Picker
            Picker("", selection: $selectedTab) {
                Text("Snapshots (\(bridge.snapshotHistory.count))").tag(0)
                Text("BroccoliDB Facts").tag(1)
                Text("Telemetry").tag(2)
            }
            .pickerStyle(.segmented)
            .padding(10)

            // Content
            ScrollView {
                VStack(alignment: .leading, spacing: 12) {
                    if selectedTab == 0 {
                        snapshotsList
                    } else if selectedTab == 1 {
                        memoryFactsList
                    } else {
                        telemetryView
                    }
                }
                .padding(12)
            }
        }
        .frame(width: 330)
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(white: 0.97))
    }

    private var snapshotsList: some View {
        VStack(alignment: .leading, spacing: 10) {
            if bridge.snapshotHistory.isEmpty {
                VStack(spacing: 8) {
                    Image(systemName: "clock.arrow.2.circlepath")
                        .font(.system(size: 24))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    Text("No frame snapshots recorded yet. Run a prompt turn to capture deterministic state.")
                        .font(.system(size: 11.5))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .multilineTextAlignment(.center)
                }
                .padding(.top, 24)
                .frame(maxWidth: .infinity)
            } else {
                ForEach(bridge.snapshotHistory.reversed()) { snapshot in
                    VStack(alignment: .leading, spacing: 6) {
                        HStack {
                            Text("Frame #\(snapshot.frameIndex)")
                                .font(.system(size: 12, weight: .bold, design: .monospaced))
                                .foregroundColor(LumiTheme.lumiElectric)

                            Spacer()

                            Button(action: {
                                bridge.rewindToSnapshot(snapshot: snapshot, sessionId: sessionId)
                            }) {
                                HStack(spacing: 4) {
                                    Image(systemName: "arrow.uturn.backward")
                                    Text("Rewind")
                                }
                                .font(.system(size: 10, weight: .semibold))
                                .foregroundColor(LumiTheme.lumiAmber)
                                .padding(.horizontal, 7)
                                .padding(.vertical, 3)
                                .background(Capsule().fill(LumiTheme.lumiAmber.opacity(0.12)))
                            }
                            .buttonStyle(.plain)
                        }

                        Text(snapshot.label)
                            .font(.system(size: 11.5, weight: .medium))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                        HStack {
                            Text("Tokens: \(snapshot.tokenCount)")
                            Spacer()
                            Text(snapshot.timestamp.formatted(date: .omitted, time: .standard))
                        }
                        .font(.system(size: 10, design: .monospaced))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }
                    .padding(10)
                    .background(
                        RoundedRectangle(cornerRadius: 8, style: .continuous)
                            .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.white)
                    )
                    .overlay(
                        RoundedRectangle(cornerRadius: 8, style: .continuous)
                            .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6)
                    )
                }
            }
        }
    }

    private var memoryFactsList: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                Text("BroccoliDB Knowledge Facts")
                    .font(.system(size: 12, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                Spacer()

                TextField("Filter facts...", text: $factSearchQuery)
                    .textFieldStyle(.plain)
                    .font(.system(size: 10.5))
                    .padding(.horizontal, 6)
                    .padding(.vertical, 3)
                    .background(Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                    .frame(width: 110)
            }

            if let snapshot = bridge.activeSnapshot, !snapshot.memoryFacts.isEmpty {
                let filtered = snapshot.memoryFacts.filter {
                    factSearchQuery.isEmpty || $0.key.localizedCaseInsensitiveContains(factSearchQuery) || $0.value.localizedCaseInsensitiveContains(factSearchQuery)
                }

                ForEach(filtered.sorted(by: { $0.key < $1.key }), id: \.key) { k, v in
                    VStack(alignment: .leading, spacing: 2) {
                        Text(k)
                            .font(.system(size: 10.5, weight: .bold, design: .monospaced))
                            .foregroundColor(LumiTheme.chatGptGreen)
                        Text(v)
                            .font(.system(size: 11, design: .monospaced))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    }
                    .padding(8)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(colorScheme == .dark ? Color.black.opacity(0.2) : Color.white)
                    .cornerRadius(6)
                    .overlay(RoundedRectangle(cornerRadius: 6).stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.5))
                }
            } else {
                Text("No active facts in memory store.")
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .padding(.top, 12)
            }
        }
    }

    private var telemetryView: some View {
        VStack(alignment: .leading, spacing: 10) {
            metricCard(title: "Mean Latency (Fast Path)", value: "\(String(format: "%.2f", bridge.lastLatencyMs)) ms", icon: "bolt.fill", color: LumiTheme.lumiElectric)
            metricCard(title: "Throughput Baseline", value: "\(Int(bridge.currentFps)) fps", icon: "speedometer", color: LumiTheme.chatGptGreen)
            metricCard(title: "Memory Substrate", value: "16.0 MB Arena (Zero-GC)", icon: "memorychip", color: LumiTheme.lumiPurple)
            metricCard(title: "Active State", value: bridge.engineStatusText, icon: "circle.fill", color: bridge.isGenerating ? .yellow : .green)
        }
    }

    private func metricCard(title: String, value: String, icon: String, color: Color) -> some View {
        HStack(spacing: 10) {
            Image(systemName: icon)
                .font(.system(size: 14))
                .foregroundColor(color)
                .frame(width: 24, height: 24)

            VStack(alignment: .leading, spacing: 2) {
                Text(title)
                    .font(.system(size: 10, weight: .medium))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                Text(value)
                    .font(.system(size: 12, weight: .semibold, design: .monospaced))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
            }
            Spacer()
        }
        .padding(10)
        .background(
            RoundedRectangle(cornerRadius: 8, style: .continuous)
                .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.white)
        )
    }
}

