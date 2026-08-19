import SwiftUI

/// Visual flowchart node map representing all application screens and user flows.
public struct ProductBlueprintView: View {
    let projectName: String
    @Environment(\.colorScheme) private var colorScheme

    private let screenNodes = [
        ("Splash / Onboarding", "sparkles", "Initial brand introduction & permission flow"),
        ("Authentication Gate", "lock.shield", "OAuth PKCE & biometric session login"),
        ("Main Workspace Dashboard", "macwindow", "Primary interactive hub with live analytics"),
        ("Detail Inspector Drawer", "sidebar.right", "Deep property editor & snapshot rollback"),
        ("Settings & Integrations", "gearshape.2", "API keys, model selection & data export")
    ]

    public var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                // Header
                HStack {
                    Image(systemName: "point.filled.topleft.down.curvedto.point.bottomright.up")
                        .font(.system(size: 14, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                    Text("Interactive Application Blueprint")
                        .font(.system(size: 14, weight: .bold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    Spacer()
                    Text("5 Active User Journeys")
                        .font(.system(size: 11, design: .monospaced))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }

                // Visual Flow Graph
                VStack(spacing: 14) {
                    ForEach(Array(screenNodes.enumerated()), id: \.offset) { index, node in
                        VStack(spacing: 8) {
                            HStack(spacing: 12) {
                                Circle()
                                    .fill(LumiTheme.chatGptGreen.opacity(0.15))
                                    .frame(width: 32, height: 32)
                                    .overlay(
                                        Image(systemName: node.1)
                                            .font(.system(size: 13, weight: .semibold))
                                            .foregroundColor(LumiTheme.chatGptGreen)
                                    )

                                VStack(alignment: .leading, spacing: 2) {
                                    Text(node.0)
                                        .font(.system(size: 13, weight: .semibold))
                                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                                    Text(node.2)
                                        .font(.system(size: 11))
                                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                }

                                Spacer()

                                Text("Screen #\(index + 1)")
                                    .font(.system(size: 10, design: .monospaced))
                                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                    .padding(.horizontal, 6)
                                    .padding(.vertical, 2)
                                    .background(Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                            }
                            .padding(12)
                            .background(
                                RoundedRectangle(cornerRadius: 10, style: .continuous)
                                    .fill(colorScheme == .dark ? Color(red: 0.14, green: 0.14, blue: 0.16) : Color.white)
                            )
                            .overlay(
                                RoundedRectangle(cornerRadius: 10, style: .continuous)
                                    .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.8)
                            )

                            if index < screenNodes.count - 1 {
                                Image(systemName: "arrow.down")
                                    .font(.system(size: 12, weight: .bold))
                                    .foregroundColor(LumiTheme.chatGptGreen.opacity(0.6))
                            }
                        }
                    }
                }
            }
            .padding(18)
        }
        .background(colorScheme == .dark ? Color(red: 0.10, green: 0.10, blue: 0.12) : Color(white: 0.98))
    }
}
