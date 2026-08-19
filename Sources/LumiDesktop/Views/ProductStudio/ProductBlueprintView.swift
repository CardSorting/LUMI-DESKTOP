import SwiftUI

/// Visual flowchart node map representing all application screens and user flows.
public struct ProductBlueprintView: View {
    let projectName: String
    @Environment(\.colorScheme) private var colorScheme
    @State private var selectedScreenIndex: Int = 0
    @State private var scaffoldNotification: String? = nil

    private struct ScreenBlueprint: Identifiable {
        let id = UUID()
        let name: String
        let icon: String
        let subtitle: String
        let components: [String]
        let status: String
        let statusColor: Color
    }

    private let screenBlueprints: [ScreenBlueprint] = [
        ScreenBlueprint(
            name: "Splash / Onboarding",
            icon: "sparkles",
            subtitle: "Brand introduction, feature highlight carousel & permission gate",
            components: ["HeroTitle", "FeatureCarousel", "GetStartedCTA", "OAuthButtons"],
            status: "Ready · Tested",
            statusColor: LumiTheme.chatGptGreen
        ),
        ScreenBlueprint(
            name: "Authentication Gate",
            icon: "lock.shield",
            subtitle: "OAuth 2.0 PKCE token handshake & biometric biometric passkey login",
            components: ["PasskeyAuthHUD", "MagicLinkInput", "SocialLogins", "SecurityBadge"],
            status: "Ready · Tested",
            statusColor: LumiTheme.chatGptGreen
        ),
        ScreenBlueprint(
            name: "Main Workspace Dashboard",
            icon: "macwindow",
            subtitle: "Primary interactive hub with live canvas, stats ticker & chat dock",
            components: ["StatsTicker", "CanvasStage", "TurnTimeline", "ActionRibbon"],
            status: "Live in Sandbox",
            statusColor: LumiTheme.lumiElectric
        ),
        ScreenBlueprint(
            name: "Detail Inspector Drawer",
            icon: "sidebar.right",
            subtitle: "Deep element property editor & deterministic snapshot rollback",
            components: ["TimelineScrubber", "FactExplorer", "TelemetryCard", "DiffViewer"],
            status: "Synthesized",
            statusColor: LumiTheme.lumiAmber
        ),
        ScreenBlueprint(
            name: "Settings & Integrations",
            icon: "gearshape.2",
            subtitle: "API keys, model selection, local server ports & export formats",
            components: ["ModelMatrix", "PortSelector", "ExportPills", "ProfileBadge"],
            status: "Ready · Tested",
            statusColor: LumiTheme.chatGptGreen
        )
    ]

    public var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                // Header
                HStack {
                    HStack(spacing: 8) {
                        Image(systemName: "point.filled.topleft.down.curvedto.point.bottomright.up")
                            .font(.system(size: 15, weight: .bold))
                            .foregroundColor(LumiTheme.chatGptGreen)
                        Text("Application Blueprint & User Journey")
                            .font(.system(size: 14, weight: .bold))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    }
                    Spacer()
                    Text("5 Flow Nodes · 100% Coverage")
                        .font(.system(size: 11, weight: .medium, design: .monospaced))
                        .foregroundColor(LumiTheme.chatGptGreen)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 3)
                        .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
                }

                if let msg = scaffoldNotification {
                    Text(msg)
                        .font(.system(size: 11, weight: .medium))
                        .foregroundColor(LumiTheme.chatGptGreen)
                        .padding(.horizontal, 10)
                        .padding(.vertical, 4)
                        .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
                }

                // Visual Flow Graph
                VStack(spacing: 12) {
                    ForEach(Array(screenBlueprints.enumerated()), id: \.offset) { index, node in
                        VStack(spacing: 8) {
                            HStack(alignment: .top, spacing: 14) {
                                Circle()
                                    .fill(LumiTheme.chatGptGreen.opacity(0.15))
                                    .frame(width: 36, height: 36)
                                    .overlay(
                                        Image(systemName: node.icon)
                                            .font(.system(size: 15, weight: .semibold))
                                            .foregroundColor(LumiTheme.chatGptGreen)
                                    )

                                VStack(alignment: .leading, spacing: 4) {
                                    HStack {
                                        Text(node.name)
                                            .font(.system(size: 13, weight: .bold))
                                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                                        Spacer()

                                        Text(node.status)
                                            .font(.system(size: 9.5, weight: .semibold, design: .monospaced))
                                            .foregroundColor(node.statusColor)
                                            .padding(.horizontal, 6)
                                            .padding(.vertical, 2)
                                            .background(Capsule().fill(node.statusColor.opacity(0.12)))

                                        Text("Screen #\(index + 1)")
                                            .font(.system(size: 9.5, design: .monospaced))
                                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                    }

                                    Text(node.subtitle)
                                        .font(.system(size: 11.5))
                                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

                                    // Component Pills
                                    HStack(spacing: 6) {
                                        ForEach(node.components, id: \.self) { comp in
                                            Text("<\(comp) />")
                                                .font(.system(size: 9.5, weight: .medium, design: .monospaced))
                                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                                .padding(.horizontal, 6)
                                                .padding(.vertical, 2)
                                                .background(
                                                    RoundedRectangle(cornerRadius: 4)
                                                        .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                                                )
                                        }

                                        Spacer()

                                        Button(action: {
                                            withAnimation(LumiTheme.quickSpring) {
                                                scaffoldNotification = "Triggered optimization for \(node.name)"
                                            }
                                            DispatchQueue.main.asyncAfter(deadline: .now() + 2.0) {
                                                withAnimation(LumiTheme.quickSpring) { scaffoldNotification = nil }
                                            }
                                        }) {
                                            HStack(spacing: 3) {
                                                Image(systemName: "sparkles")
                                                Text("Refine")
                                            }
                                            .font(.system(size: 10, weight: .semibold))
                                            .foregroundColor(LumiTheme.chatGptGreen)
                                            .padding(.horizontal, 8)
                                            .padding(.vertical, 3)
                                            .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
                                        }
                                        .buttonStyle(.plain)
                                    }
                                    .padding(.top, 4)
                                }
                            }
                            .padding(14)
                            .background(
                                RoundedRectangle(cornerRadius: 12, style: .continuous)
                                    .fill(colorScheme == .dark ? Color(red: 0.14, green: 0.14, blue: 0.16) : Color.white)
                            )
                            .overlay(
                                RoundedRectangle(cornerRadius: 12, style: .continuous)
                                    .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.8)
                            )

                            if index < screenBlueprints.count - 1 {
                                Image(systemName: "arrow.down")
                                    .font(.system(size: 11, weight: .bold))
                                    .foregroundColor(LumiTheme.chatGptGreen.opacity(0.5))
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

