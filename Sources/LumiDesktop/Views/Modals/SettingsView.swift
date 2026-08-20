import SwiftUI

/// Settings and preferences window for LUMI Desktop featuring an AI Model Providers vault mirroring codemarie-new/webview-ui,
/// Live Voice & Karaoke Room, Public NPM Engine Auto-Sync, and Runtime Configuration.
public struct SettingsView: View {
    @ObservedObject var authService: CodexAuthService
    @ObservedObject private var syncService = NpmEngineSyncService.shared
    @ObservedObject private var speechSynth = GoogleAudioSpeechService.shared
    @ObservedObject private var speechToText = SpeechToTextService.shared
    @ObservedObject private var modelService = ModelProviderService.shared
    let onClose: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var selectedTab: String = "models"

    @AppStorage("lumi_engine_source") private var engineSource: String = "npm"
    @AppStorage("lumi_workspace_path") private var workspacePath: String = "/Users/bozoegg/Desktop/LUMI-NEW"
    @AppStorage("lumi_node_path") private var nodePath: String = "/opt/homebrew/bin/node"
    @AppStorage("lumi_npm_registry") private var npmRegistryUrl: String = "https://registry.npmjs.org"
    @AppStorage("lumi_npm_auto_sync_enabled") private var autoSyncEnabled: Bool = true
    @AppStorage("lumi_default_model") private var defaultModel: String = "gpt-5.6-terra"

    // Voice & Speech Settings
    @AppStorage("lumi_talk_back_enabled") private var talkBackEnabled: Bool = true
    @AppStorage("lumi_voice_lang") private var voiceLang: String = "en-US"
    @AppStorage("lumi_voice_sound_enabled") private var soundCuesEnabled: Bool = true
    @AppStorage("lumi_voice_silence_ms") private var silenceTimeoutMs: Double = 3000.0
    @AppStorage("lumi_voice_model_id") private var voiceModelId: String = "google-web-en"

    @State private var syncStatusBanner: String? = nil
    @State private var syncSuccess: Bool = true

    public init(authService: CodexAuthService, initialTab: String = "models", onClose: @escaping () -> Void) {
        self.authService = authService
        self._selectedTab = State(initialValue: initialTab)
        self.onClose = onClose
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            // Header with Tab Picker
            HStack {
                HStack(spacing: 8) {
                    Image(systemName: "gearshape.fill")
                        .font(.system(size: 15, weight: .bold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                    Text("Settings")
                        .font(.system(size: 14, weight: .semibold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                }

                Spacer()

                // Segmented Tab Selector
                Picker("", selection: $selectedTab) {
                    Label("Codex Models", systemImage: "cpu").tag("models")
                    Label("Account", systemImage: "person.crop.circle").tag("auth")
                    Label("Voice & Audio", systemImage: "mic.fill").tag("voice")
                    Label("Engine Sync", systemImage: "bolt.horizontal.fill").tag("engine")
                    Label("System", systemImage: "gearshape").tag("runtime")
                }
                .pickerStyle(.segmented)
                .frame(width: 520)

                Spacer()

                Button(action: onClose) {
                    HStack(spacing: 4) {
                        Image(systemName: "arrow.left")
                            .font(.system(size: 10, weight: .bold))
                        Text("Back to Chat")
                            .font(.system(size: 11, weight: .medium))
                    }
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                    .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 10)
            .background(.ultraThinMaterial)

            Divider().opacity(0.15)

            // Tab Content
            Group {
                if selectedTab == "models" {
                    ProviderModelGridSettingsView()
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                } else if selectedTab == "voice" {
                    LiveVoiceKaraokeRoomView()
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                } else {
                    ScrollView {
                        VStack(alignment: .leading, spacing: 18) {
                            if selectedTab == "engine" {
                                npmEngineSection
                            } else if selectedTab == "auth" {
                                authSection
                            } else if selectedTab == "runtime" {
                                runtimeConfigSection
                            }
                        }
                        .padding(16)
                    }
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)

            if let banner = syncStatusBanner {
                HStack(spacing: 8) {
                    Image(systemName: syncSuccess ? "checkmark.circle.fill" : "exclamationmark.triangle.fill")
                        .foregroundColor(syncSuccess ? .green : .orange)
                    Text(banner)
                        .font(.system(size: 11.5))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    Spacer()
                }
                .padding(8)
                .background(
                    RoundedRectangle(cornerRadius: 6)
                        .fill(syncSuccess ? Color.green.opacity(0.1) : Color.orange.opacity(0.1))
                )
                .padding(.horizontal, 16)
            }

            Divider().opacity(0.2)

            // Footer
            HStack {
                if selectedTab == "models" {
                    HStack(spacing: 6) {
                        Circle().fill(LumiTheme.chatGptGreen).frame(width: 5, height: 5)
                        Text("\(modelService.allAvailableModels.count) models available · Multi-Provider Vault active")
                            .font(.system(size: 10.5))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }
                } else if selectedTab != "voice" {
                    Button(action: {
                        authService.refreshStatus()
                        syncService.refreshInstalledVersion()
                    }) {
                        Label("Refresh Status", systemImage: "arrow.clockwise")
                            .font(.system(size: 11))
                    }
                    .buttonStyle(.plain)
                } else {
                    HStack(spacing: 6) {
                        Circle().fill(LumiTheme.chatGptGreen).frame(width: 5, height: 5)
                        Text("Google Web Audio Engine Active · 100% Client-side Voice Recognition")
                            .font(.system(size: 10.5))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }
                }

                Spacer()

                Button("Done", action: onClose)
                    .font(.system(size: 11, weight: .semibold))
                    .foregroundColor(.white)
                    .padding(.horizontal, 12)
                    .padding(.vertical, 4)
                    .background(RoundedRectangle(cornerRadius: 6).fill(LumiTheme.chatGptGreen))
                    .buttonStyle(.plain)
                    .keyboardShortcut(.defaultAction)
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 8)
            .background(.ultraThinMaterial)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(
            VisualEffectBlur(material: .sidebar, blendingMode: .behindWindow, state: .active)
                .overlay(
                    colorScheme == .dark
                        ? Color(red: 0.08, green: 0.08, blue: 0.10).opacity(0.85)
                        : Color.white.opacity(0.85)
                )
        )
        .onAppear {
            syncService.refreshInstalledVersion()
            Task {
                await syncService.checkForUpdates()
            }
        }
    }

    // MARK: - NPM Engine Section
    private var npmEngineSection: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack {
                Text("AUTONOMOUS ENGINE RUNTIME")
                    .font(.system(size: 10.5, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                Spacer()

                Picker("", selection: $engineSource) {
                    Text("Public NPM (Auto-Sync)").tag("npm")
                    Text("Local Workspace").tag("workspace")
                }
                .pickerStyle(.segmented)
                .frame(width: 250)
            }

            if engineSource == "npm" {
                VStack(alignment: .leading, spacing: 10) {
                    HStack(alignment: .top) {
                        VStack(alignment: .leading, spacing: 3) {
                            HStack(spacing: 6) {
                                Text("lumi-joy")
                                    .font(.system(size: 14, weight: .bold, design: .monospaced))
                                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                                Text("NPM Public Package")
                                    .font(.system(size: 10, weight: .semibold))
                                    .foregroundColor(LumiTheme.chatGptGreen)
                                    .padding(.horizontal, 6)
                                    .padding(.vertical, 2)
                                    .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.15)))
                            }

                            Text("Installed: \(syncService.installedVersion) · Latest: \(syncService.latestVersion)")
                                .font(.system(size: 11, design: .monospaced))
                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        }

                        Spacer()

                        if syncService.isSyncing {
                            HStack(spacing: 4) {
                                ProgressView().scaleEffect(0.5)
                                Text("Syncing...")
                                    .font(.system(size: 11, weight: .medium))
                                    .foregroundColor(.orange)
                            }
                        } else if syncService.hasUpdateAvailable {
                            Text("Update Available")
                                .font(.system(size: 10.5, weight: .bold))
                                .foregroundColor(.white)
                                .padding(.horizontal, 8)
                                .padding(.vertical, 3)
                                .background(Capsule().fill(Color.blue))
                        } else {
                            HStack(spacing: 4) {
                                Image(systemName: "checkmark.circle.fill")
                                    .foregroundColor(.green)
                                    .font(.system(size: 11))
                                Text("Up to date")
                                    .font(.system(size: 11, weight: .medium))
                                    .foregroundColor(.green)
                            }
                        }
                    }

                    if !syncService.syncProgressMessage.isEmpty && syncService.syncProgressMessage != "Ready" {
                        Text(syncService.syncProgressMessage)
                            .font(.system(size: 10, design: .monospaced))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                            .lineLimit(1)
                    }

                    HStack(spacing: 8) {
                        Button(action: {
                            Task {
                                await syncService.checkForUpdates()
                                syncStatusBanner = "Checked NPM registry: Latest version is \(syncService.latestVersion)"
                                syncSuccess = true
                            }
                        }) {
                            HStack(spacing: 4) {
                                if syncService.isCheckingUpdates {
                                    ProgressView().scaleEffect(0.5)
                                } else {
                                    Image(systemName: "arrow.triangle.2.circlepath")
                                }
                                Text("Check for Updates")
                            }
                            .font(.system(size: 11.5, weight: .medium))
                        }
                        .disabled(syncService.isCheckingUpdates || syncService.isSyncing)

                        Button(action: {
                            Task {
                                do {
                                    try await syncService.syncEngineFromNpm(versionTag: "latest", force: true)
                                    syncStatusBanner = "Engine successfully updated to \(syncService.installedVersion)!"
                                    syncSuccess = true
                                } catch {
                                    syncStatusBanner = "Sync error: \(error.localizedDescription)"
                                    syncSuccess = false
                                }
                            }
                        }) {
                            HStack(spacing: 4) {
                                if syncService.isSyncing {
                                    ProgressView().scaleEffect(0.5)
                                } else {
                                    Image(systemName: "icloud.and.arrow.down.fill")
                                }
                                Text(syncService.hasUpdateAvailable ? "Update to \(syncService.latestVersion)" : "Sync from NPM Now")
                            }
                            .font(.system(size: 11.5, weight: .semibold))
                            .foregroundColor(.white)
                            .padding(.horizontal, 10)
                            .padding(.vertical, 4)
                            .background(Capsule().fill(LumiTheme.chatGptGreen))
                        }
                        .buttonStyle(.plain)
                        .disabled(syncService.isSyncing)

                        Spacer()
                    }

                    Divider().opacity(0.2)

                    Toggle("Automatically check and auto-sync updates on launch", isOn: $autoSyncEnabled)
                        .font(.system(size: 11.5))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }
                .padding(12)
                .background(
                    RoundedRectangle(cornerRadius: 8, style: .continuous)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))
                )
            } else {
                VStack(alignment: .leading, spacing: 8) {
                    Text("LOCAL DEVELOPER WORKSPACE DIRECTORY")
                        .font(.system(size: 10.5, weight: .bold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                    TextField("Workspace Path", text: $workspacePath)
                        .textFieldStyle(.roundedBorder)
                        .font(.system(size: 12, design: .monospaced))

                    Text("Directly executes the TypeScript codebase at \(workspacePath) for rapid prototyping and live code edits.")
                        .font(.system(size: 10.5))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .padding(12)
                .background(
                    RoundedRectangle(cornerRadius: 8, style: .continuous)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))
                )
            }
        }
    }

    // MARK: - Auth Section
    private var authSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("OPENAI CODEX OAUTH ACCOUNT")
                .font(.system(size: 10.5, weight: .bold))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            VStack(alignment: .leading, spacing: 12) {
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
                            .font(.system(size: 11, design: .monospaced))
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

                Divider().opacity(0.15)

                HStack(spacing: 8) {
                    if authService.profile.isAuthenticated {
                        Button(action: {
                            authService.refreshStatus()
                        }) {
                            Label("Refresh Status", systemImage: "arrow.clockwise")
                                .font(.system(size: 11.5))
                        }

                        Spacer()

                        Button(action: {
                            authService.logout()
                        }) {
                            Text("Sign Out")
                                .font(.system(size: 11.5, weight: .medium))
                                .foregroundColor(.red)
                        }
                    } else {
                        Button(action: {
                            authService.startBrowserLogin()
                        }) {
                            HStack(spacing: 4) {
                                Image(systemName: "person.crop.circle.badge.plus")
                                Text("Sign In with ChatGPT")
                            }
                            .font(.system(size: 11.5, weight: .semibold))
                            .foregroundColor(.white)
                            .padding(.horizontal, 12)
                            .padding(.vertical, 5)
                            .background(Capsule().fill(LumiTheme.chatGptGreen))
                        }
                        .buttonStyle(.plain)

                        Spacer()
                    }
                }
            }
            .padding(12)
            .background(
                RoundedRectangle(cornerRadius: 8, style: .continuous)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))
            )
        }
    }

    // MARK: - Runtime Config Section
    private var runtimeConfigSection: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text("SYSTEM RUNTIME ENVIRONMENT")
                .font(.system(size: 10.5, weight: .bold))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            VStack(alignment: .leading, spacing: 8) {
                Text("Node.js Binary Path")
                    .font(.system(size: 11, weight: .medium))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

                TextField("Node.js Path", text: $nodePath)
                    .textFieldStyle(.roundedBorder)
                    .font(.system(size: 11.5, design: .monospaced))

                Text("Custom NPM Registry URL")
                    .font(.system(size: 11, weight: .medium))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    .padding(.top, 4)

                TextField("NPM Registry", text: $npmRegistryUrl)
                    .textFieldStyle(.roundedBorder)
                    .font(.system(size: 11.5, design: .monospaced))

                Divider().opacity(0.2)

                Toggle("Enable Web Audio Chimes (Start/Stop Dictation Tones)", isOn: $soundCuesEnabled)
                    .font(.system(size: 11.5))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

                Toggle("Automatically Speak Assistant Replies Aloud (Talk Back)", isOn: $talkBackEnabled)
                    .font(.system(size: 11.5))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }
            .padding(12)
            .background(
                RoundedRectangle(cornerRadius: 8, style: .continuous)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))
            )
        }
    }
}
