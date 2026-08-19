import SwiftUI

/// Expandable ledger card displaying autonomous tool actions executed by the agent engine.
public struct ToolCallCardView: View {
    @Binding var tool: ToolExecution
    @Environment(\.colorScheme) private var colorScheme
    @State private var isHovered: Bool = false

    public var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            // Header Button
            Button(action: {
                withAnimation(LumiTheme.quickSpring) {
                    tool.isExpanded.toggle()
                }
            }) {
                HStack(spacing: 8) {
                    Image(systemName: tool.displayIcon)
                        .font(.system(size: 12, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)

                    Text(tool.toolName)
                        .font(.system(size: 12, weight: .semibold, design: .monospaced))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                    Spacer()

                    // Latency / Status Badge
                    if tool.durationMs > 0 {
                        Text(String(format: "%.1fms", tool.durationMs))
                            .font(.system(size: 10, weight: .medium, design: .monospaced))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                            .padding(.horizontal, 6)
                            .padding(.vertical, 2)
                            .background(
                                Capsule()
                                    .fill(colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.05))
                            )
                    }

                    Image(systemName: "circle.fill")
                        .font(.system(size: 6))
                        .foregroundColor(tool.status == .completed ? .green : (tool.status == .failed ? .red : .yellow))

                    Image(systemName: tool.isExpanded ? "chevron.up" : "chevron.down")
                        .font(.system(size: 10, weight: .semibold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .padding(.horizontal, 10)
                .padding(.vertical, 8)
                .background(
                    RoundedRectangle(cornerRadius: 8, style: .continuous)
                        .fill(isHovered ? (colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)) : Color.clear)
                )
            }
            .buttonStyle(.plain)
            .onHover { isHovered = $0 }

            // Expanded Output Drawer
            if tool.isExpanded {
                VStack(alignment: .leading, spacing: 6) {
                    Divider()
                        .opacity(0.3)

                    if !tool.parameters.isEmpty {
                        VStack(alignment: .leading, spacing: 2) {
                            Text("PARAMETERS")
                                .font(.system(size: 9, weight: .bold))
                                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                            ForEach(tool.parameters.sorted(by: { $0.key < $1.key }), id: \.key) { k, v in
                                HStack {
                                    Text("\(k):")
                                        .font(.system(size: 11, weight: .semibold, design: .monospaced))
                                        .foregroundColor(LumiTheme.lumiElectric)
                                    Text(v)
                                        .font(.system(size: 11, design: .monospaced))
                                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                }
                            }
                        }
                    }

                    if let output = tool.output, !output.isEmpty {
                        VStack(alignment: .leading, spacing: 2) {
                            Text("RESULT OUTPUT")
                                .font(.system(size: 9, weight: .bold))
                                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                            Text(output)
                                .font(.system(size: 11, design: .monospaced))
                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                .padding(8)
                                .frame(maxWidth: .infinity, alignment: .leading)
                                .background(colorScheme == .dark ? Color.black.opacity(0.3) : Color.white.opacity(0.8))
                                .cornerRadius(6)
                                .textSelection(.enabled)
                        }
                    }
                }
                .padding(10)
            }
        }
        .background(
            RoundedRectangle(cornerRadius: 8, style: .continuous)
                .fill(colorScheme == .dark ? Color(white: 0.14) : Color(white: 0.96))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 8, style: .continuous)
                .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6)
        )
        .padding(.vertical, 3)
    }
}
