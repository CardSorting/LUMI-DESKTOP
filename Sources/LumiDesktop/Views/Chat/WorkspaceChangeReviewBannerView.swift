import SwiftUI

public struct WorkspaceModifiedFile: Identifiable, Hashable {
    public let id = UUID()
    public let fileName: String
    public let linesAdded: Int
    public let linesRemoved: Int
    public let fileType: String

    public init(fileName: String, linesAdded: Int, linesRemoved: Int, fileType: String) {
        self.fileName = fileName
        self.linesAdded = linesAdded
        self.linesRemoved = linesRemoved
        self.fileType = fileType
    }
}

/// Interactive Workspace Change & Diff Reviewer banner inspired by Claude Artifacts and Codex Agent review modes.
public struct WorkspaceChangeReviewBannerView: View {
    let summary: String
    let modifiedFiles: [WorkspaceModifiedFile]
    let onAccept: () -> Void
    let onRevert: () -> Void
    let onOpenLivePreview: () -> Void
    let onInspectDiff: (WorkspaceModifiedFile) -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var isExpanded: Bool = false

    public var body: some View {
        VStack(spacing: 0) {
            // Header Action Banner
            HStack(spacing: 12) {
                // Icon Emblem
                ZStack {
                    RoundedRectangle(cornerRadius: 8, style: .continuous)
                        .fill(LumiTheme.chatGptGreen.opacity(0.18))
                        .frame(width: 32, height: 32)

                    Image(systemName: "checkmark.circle.badge.questionmark.fill")
                        .font(.system(size: 15, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }

                VStack(alignment: .leading, spacing: 2) {
                    HStack(spacing: 6) {
                        Text("WORKSPACE CHANGES READY")
                            .font(.system(size: 10, weight: .bold, design: .monospaced))
                            .foregroundColor(LumiTheme.chatGptGreen)

                        Text("· \(modifiedFiles.count) files modified")
                            .font(.system(size: 10, design: .monospaced))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    }

                    Text(summary)
                        .font(.system(size: 12, weight: .medium))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                        .lineLimit(1)
                }

                Spacer()

                // Actions
                HStack(spacing: 8) {
                    // Preview Button
                    Button(action: onOpenLivePreview) {
                        HStack(spacing: 4) {
                            Image(systemName: "play.circle.fill")
                            Text("Preview")
                        }
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                        .padding(.horizontal, 9)
                        .padding(.vertical, 4.5)
                        .background(
                            Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12))
                        )
                    }
                    .buttonStyle(.plain)

                    // Revert Button
                    Button(action: onRevert) {
                        Text("Revert")
                            .font(.system(size: 11, weight: .medium))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                            .padding(.horizontal, 8)
                            .padding(.vertical, 4.5)
                            .background(
                                Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                            )
                    }
                    .buttonStyle(.plain)
                    .help("Revert sandbox back to previous frame")

                    // Keep Changes Button
                    Button(action: onAccept) {
                        HStack(spacing: 4) {
                            Image(systemName: "checkmark")
                            Text("Keep Changes")
                        }
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundColor(.white)
                        .padding(.horizontal, 10)
                        .padding(.vertical, 4.5)
                        .background(
                            Capsule().fill(LumiTheme.chatGptGreen)
                        )
                    }
                    .buttonStyle(.plain)

                    // Expand Files Toggle
                    Button(action: {
                        withAnimation(LumiTheme.quickSpring) {
                            isExpanded.toggle()
                        }
                    }) {
                        Image(systemName: isExpanded ? "chevron.up" : "chevron.down")
                            .font(.system(size: 11, weight: .semibold))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                            .padding(4)
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, 14)
            .padding(.vertical, 10)
            .background(
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .fill(colorScheme == .dark ? Color(red: 0.14, green: 0.15, blue: 0.17) : Color(white: 0.96))
            )
            .overlay(
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .stroke(LumiTheme.chatGptGreen.opacity(0.35), lineWidth: 1.0)
            )

            // Expandable File List Drawer
            if isExpanded {
                VStack(spacing: 6) {
                    Divider().opacity(0.3).padding(.vertical, 2)

                    ForEach(modifiedFiles) { file in
                        Button(action: { onInspectDiff(file) }) {
                            HStack(spacing: 8) {
                                Image(systemName: "doc.text.fill")
                                    .font(.system(size: 11))
                                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

                                Text(file.fileName)
                                    .font(.system(size: 11.5, weight: .medium, design: .monospaced))
                                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                                Spacer()

                                HStack(spacing: 4) {
                                    Text("+\(file.linesAdded)")
                                        .font(.system(size: 10.5, weight: .bold, design: .monospaced))
                                        .foregroundColor(Color.green)
                                    Text("-\(file.linesRemoved)")
                                        .font(.system(size: 10.5, weight: .bold, design: .monospaced))
                                        .foregroundColor(Color.red)
                                }

                                Image(systemName: "chevron.right")
                                    .font(.system(size: 9))
                                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                            }
                            .padding(.horizontal, 10)
                            .padding(.vertical, 5)
                            .background(
                                RoundedRectangle(cornerRadius: 6)
                                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
                            )
                        }
                        .buttonStyle(.plain)
                    }
                }
                .padding(.horizontal, 12)
                .padding(.bottom, 8)
                .background(
                    RoundedRectangle(cornerRadius: 12, style: .continuous)
                        .fill(colorScheme == .dark ? Color(red: 0.13, green: 0.14, blue: 0.16) : Color(white: 0.97))
                )
            }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 4)
    }
}
