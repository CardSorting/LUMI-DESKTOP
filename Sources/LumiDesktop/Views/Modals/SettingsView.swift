import SwiftUI

/// Settings and preferences window for LUMI Desktop.
public struct SettingsView: View {
    @ObservedObject var authService: CodexAuthService
    let onClose: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @AppStorage("lumi_workspace_path") private var workspacePath: String = "/Users/bozoegg/Desktop/LUMI-NEW"
    @AppStorage("lumi_node_path") private var nodePath: String = "/opt/homebrew/bin/node"
    @AppStorage("lumi_default_model") private var defaultModel: String = "gpt-5.6-terra"

    public var body: some View {
        VStack(alignment: .leading, spacing: 18) {
            // Header
            HStack {
                HStack(spacing: 8) {
                    Image(systemName: "gearshape.fill")
                        .font(.system(size: 18, weight: .bold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                    Text("LUMI Desktop Settings")
                        .font(.system(size: 16, weight: .semibold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                }

                Spacer()

                Button(action: onClose) {
                    Image(systemName: "xmark.circle.fill")
                        .font(.system(size: 16))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .buttonStyle(.plain)
            }

            Divider().opacity(0.4)

            // Settings Sections
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    // Account & Codex OAuth
                    VStack(alignment: .leading, spacing: 8) {
                        Text("AUTHENTICATION & OAUTH")
                            .font(.system(size: 11, weight: .bold))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                        HStack {
                            VStack(alignment: .leading, spacing: 2) {
                                HStack(spacing: 6) {
                                    Text(authService.profile.name)
                                        .font(.system(size: 13, weight: .semibold))
                                    if authService.profile.isAuthenticated {
                                        Image(systemName: "checkmark.seal.fill")
                                            .foregroundColor(LumiTheme.chatGptGreen)
                                            .font(.system(size: 11))
                                    }
                                }
                                Text(authService.profile.email)
                                    .font(.system(size: 11))
                                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                            }

                            Spacer()

                            Text(authService.profile.planType)
                                .font(.system(size: 11, weight: .semibold))
                                .foregroundColor(LumiTheme.chatGptGreen)
                                .padding(.horizontal, 8)
                                .padding(.vertical, 4)
                                .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
                        }
                        .padding(12)
                        .background(
                            RoundedRectangle(cornerRadius: 8, style: .continuous)
                                .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))
                        )
                    }

                    // Workspace Configuration
                    VStack(alignment: .leading, spacing: 8) {
                        Text("ENGINE WORKSPACE DIRECTORY")
                            .font(.system(size: 11, weight: .bold))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                        TextField("Workspace Path", text: $workspacePath)
                            .textFieldStyle(.roundedBorder)
                            .font(.system(size: 12, design: .monospaced))

                        Text("Location of the LUMI-NEW monolithic TypeScript framework.")
                            .font(.system(size: 10))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }

                    // Node.js Binary
                    VStack(alignment: .leading, spacing: 8) {
                        Text("NODE.JS RUNTIME PATH")
                            .font(.system(size: 11, weight: .bold))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                        TextField("Node.js Path", text: $nodePath)
                            .textFieldStyle(.roundedBorder)
                            .font(.system(size: 12, design: .monospaced))
                    }
                }
            }

            Divider().opacity(0.4)

            // Footer Buttons
            HStack {
                Button("Refresh OAuth") {
                    authService.refreshStatus()
                }

                Spacer()

                Button("Done", action: onClose)
                    .keyboardShortcut(.defaultAction)
            }
        }
        .padding(20)
        .frame(width: 500, height: 420)
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color.white)
    }
}
