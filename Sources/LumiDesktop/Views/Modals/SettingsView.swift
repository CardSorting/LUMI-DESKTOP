import SwiftUI

/// Settings and preferences window for LUMI Desktop featuring an ultra-clean dedicated Live Voice & Karaoke Room tab,
/// Advanced AI Models & Providers Vault (OpenRouter, Anthropic, Gemini, DeepSeek, xAI, Groq, Ollama),
/// Public NPM Engine Auto-Sync, and Runtime Configuration.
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

    // Provider Key Visibility Toggles
    @State private var visibleKeyProviders: Set<ModelProviderId> = []
    @State private var syncStatusBanner: String? = nil
    @State private var syncSuccess: Bool = true

    public var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            // Header with Tab Picker
            HStack {
                HStack(spacing: 8) {
                    Image(systemName: "cpu.fill")
                        .font(.system(size: 16, weight: .bold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                    Text("LUMI Control Center")
                        .font(.system(size: 15, weight: .semibold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                }

                Spacer()

                // Segmented Tab Selector
                Picker("", selection: $selectedTab) {
                    Label("AI Models", systemImage: "cpu").tag("models")
                    Label("Voice & Karaoke", systemImage: "mic.fill").tag("voice")
                    Label("Engine Sync", systemImage: "bolt.horizontal.fill").tag("engine")
                    Label("Account", systemImage: "person.crop.circle").tag("auth")
                    Label("System", systemImage: "gearshape").tag("runtime")
                }
                .pickerStyle(.segmented)
                .frame(width: 480)

                Spacer()

                Button(action: onClose) {
                    Image(systemName: "xmark.circle.fill")
                        .font(.system(size: 16))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .buttonStyle(.plain)
            }

            Divider().opacity(0.3)

            // Tab Content
            if selectedTab == "voice" {
                // EXCLUSIVE LIVE VOICE & KARAOKE ROOM
                LiveVoiceKaraokeRoomView()
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
            } else {
                ScrollView {
                    VStack(alignment: .leading, spacing: 18) {
                        if selectedTab == "models" {
                            modelsAndProvidersSection
                        } else if selectedTab == "engine" {
                            npmEngineSection
                        } else if selectedTab == "auth" {
                            authSection
                        } else if selectedTab == "runtime" {
                            runtimeConfigSection
                        }
                    }
                    .padding(.vertical, 4)
                }
            }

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
            }

            Divider().opacity(0.3)

            // Footer Buttons
            HStack {
                if selectedTab == "models" {
                    HStack(spacing: 6) {
                        Circle().fill(LumiTheme.chatGptGreen).frame(width: 6, height: 6)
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
                    }
                } else {
                    HStack(spacing: 6) {
                        Circle().fill(LumiTheme.chatGptGreen).frame(width: 6, height: 6)
                        Text("Google Web Audio Engine Active · 100% Client-side Voice Recognition")
                            .font(.system(size: 10.5))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }
                }

                Spacer()

                Button("Done", action: onClose)
                    .keyboardShortcut(.defaultAction)
            }
        }
        .padding(18)
        .frame(width: 680, height: 620)
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color.white)
        .onAppear {
            syncService.refreshInstalledVersion()
            Task {
                await syncService.checkForUpdates()
            }
        }
    }

    // MARK: - AI Models & Multi-Provider Vault Section
    private var modelsAndProvidersSection: some View {
        VStack(alignment: .leading, spacing: 16) {
            // Dual-Mode Model Assignment Card
            VStack(alignment: .leading, spacing: 10) {
                Text("MODE-SPECIFIC MODEL ASSIGNMENT (PLAN VS ACT)")
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                HStack(spacing: 12) {
                    // Plan Mode Model
                    VStack(alignment: .leading, spacing: 4) {
                        HStack(spacing: 4) {
                            Circle().fill(Color.purple).frame(width: 6, height: 6)
                            Text("Plan Mode Model (Deep Reasoning)")
                                .font(.system(size: 11, weight: .semibold))
                                .foregroundColor(.purple)
                        }

                        Picker("", selection: $modelService.planModeModelId) {
                            ForEach(modelService.allAvailableModels) { m in
                                Text("\(m.name) (\(m.provider.displayName))").tag(m.id)
                            }
                        }
                        .pickerStyle(.menu)
                    }
                    .frame(maxWidth: .infinity)

                    // Act Mode Model
                    VStack(alignment: .leading, spacing: 4) {
                        HStack(spacing: 4) {
                            Circle().fill(Color.blue).frame(width: 6, height: 6)
                            Text("Act Mode Model (Coding & Tools)")
                                .font(.system(size: 11, weight: .semibold))
                                .foregroundColor(.blue)
                        }

                        Picker("", selection: $modelService.actModeModelId) {
                            ForEach(modelService.allAvailableModels) { m in
                                Text("\(m.name) (\(m.provider.displayName))").tag(m.id)
                            }
                        }
                        .pickerStyle(.menu)
                    }
                    .frame(maxWidth: .infinity)
                }

                // Reasoning Effort & Thinking Budget
                HStack(spacing: 16) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Reasoning Effort Preset")
                            .font(.system(size: 11, weight: .medium))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

                        Picker("", selection: $modelService.reasoningEffort) {
                            Text("Off / Minimal").tag("off")
                            Text("Low (Fast)").tag("low")
                            Text("Medium (Balanced)").tag("medium")
                            Text("High (Deep Thinking)").tag("high")
                        }
                        .pickerStyle(.segmented)
                    }

                    VStack(alignment: .leading, spacing: 2) {
                        Text("Max Thinking Budget: \(modelService.thinkingBudgetTokens.formatted()) tokens")
                            .font(.system(size: 11, weight: .medium))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

                        Slider(
                            value: Binding(
                                get: { Double(modelService.thinkingBudgetTokens) },
                                set: { modelService.thinkingBudgetTokens = Int($0) }
                            ),
                            in: 1000...64000,
                            step: 1000
                        )
                    }
                }
                .padding(.top, 4)
            }
            .padding(12)
            .background(
                RoundedRectangle(cornerRadius: 8)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))
            )

            // Providers API Key Vault
            VStack(alignment: .leading, spacing: 10) {
                HStack {
                    Text("PROVIDER API KEYS & ENDPOINTS")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                    Spacer()

                    Button(action: {
                        Task { await modelService.refreshOpenRouterModels() }
                    }) {
                        HStack(spacing: 4) {
                            if modelService.isSyncingOpenRouter {
                                ProgressView().scaleEffect(0.5)
                            } else {
                                Image(systemName: "arrow.triangle.2.circlepath")
                            }
                            Text("Sync OpenRouter Models (\(modelService.dynamicOpenRouterModels.count))")
                        }
                        .font(.system(size: 10.5, weight: .medium))
                        .foregroundColor(LumiTheme.chatGptGreen)
                    }
                    .buttonStyle(.plain)
                }

                VStack(spacing: 8) {
                    providerKeyCard(
                        provider: .openrouter,
                        title: "OpenRouter (300+ Models)",
                        hint: "sk-or-v1-...",
                        description: "Universal gateway for Anthropic, DeepSeek, Qwen, Llama, and Gemini models."
                    )

                    providerKeyCard(
                        provider: .anthropic,
                        title: "Anthropic Direct",
                        hint: "sk-ant-...",
                        description: "Claude 3.7 Sonnet Thinking, Claude 3.5 Sonnet, and Claude 3.5 Haiku."
                    )

                    providerKeyCard(
                        provider: .gemini,
                        title: "Google Gemini Direct",
                        hint: "AIzaSy...",
                        description: "Gemini 2.5 Pro, 2.0 Flash Thinking, and 1.5 Pro multimodal models."
                    )

                    providerKeyCard(
                        provider: .deepseek,
                        title: "DeepSeek AI Direct",
                        hint: "sk-...",
                        description: "DeepSeek R1 (671B full reasoning) and DeepSeek V3."
                    )

                    providerKeyCard(
                        provider: .xai,
                        title: "xAI Grok Direct",
                        hint: "xai-...",
                        description: "Grok 2 and Grok 3 high-speed vision & reasoning models."
                    )

                    providerKeyCard(
                        provider: .groq,
                        title: "Groq LPU (Ultra-Fast)",
                        hint: "gsk_...",
                        description: "400+ tokens/second low latency Llama 3.3 and DeepSeek."
                    )

                    providerKeyCard(
                        provider: .ollama,
                        title: "Local Ollama Instance",
                        hint: "http://localhost:11434",
                        description: "100% private local Apple Silicon models (DeepSeek R1, Llama 3.3, Qwen Coder)."
                    )
                }
            }
        }
    }

    private func providerKeyCard(
        provider: ModelProviderId,
        title: String,
        hint: String,
        description: String
    ) -> some View {
        let isConfigured = modelService.isProviderConfigured(provider)
        let isKeyVisible = visibleKeyProviders.contains(provider)
        let keyBinding = Binding(
            get: { modelService.getApiKey(for: provider) },
            set: { modelService.setApiKey($0, for: provider) }
        )

        return VStack(alignment: .leading, spacing: 6) {
            HStack {
                Image(systemName: provider.iconSystemName)
                    .foregroundColor(Color(hex: provider.brandColorHex))

                Text(title)
                    .font(.system(size: 12, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                Spacer()

                if isConfigured {
                    HStack(spacing: 3) {
                        Image(systemName: "checkmark.circle.fill")
                            .foregroundColor(.green)
                            .font(.system(size: 10))
                        Text("Configured")
                            .font(.system(size: 10, weight: .medium))
                            .foregroundColor(.green)
                    }
                } else {
                    Text("Optional")
                        .font(.system(size: 10))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
            }

            Text(description)
                .font(.system(size: 10.5))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

            HStack(spacing: 6) {
                if isKeyVisible || provider == .ollama {
                    TextField(hint, text: keyBinding)
                        .textFieldStyle(.roundedBorder)
                        .font(.system(size: 11.5, design: .monospaced))
                } else {
                    SecureField(hint, text: keyBinding)
                        .textFieldStyle(.roundedBorder)
                        .font(.system(size: 11.5, design: .monospaced))
                }

                if provider != .ollama {
                    Button(action: {
                        if visibleKeyProviders.contains(provider) {
                            visibleKeyProviders.remove(provider)
                        } else {
                            visibleKeyProviders.insert(provider)
                        }
                    }) {
                        Image(systemName: isKeyVisible ? "eye.slash" : "eye")
                            .font(.system(size: 11))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    }
                    .buttonStyle(.plain)
                    .help(isKeyVisible ? "Hide API key" : "Show API key")
                }
            }
        }
        .padding(10)
        .background(
            RoundedRectangle(cornerRadius: 8)
                .fill(colorScheme == .dark ? Color.white.opacity(0.03) : Color.black.opacity(0.02))
        )
    }

    // MARK: - NPM Engine Section
    private var npmEngineSection: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack {
                Text("AUTONOMOUS ENGINE RUNTIME")
                    .font(.system(size: 11, weight: .bold))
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
    }

    // MARK: - Runtime Config Section
    private var runtimeConfigSection: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text("SYSTEM RUNTIME ENVIRONMENT")
                .font(.system(size: 11, weight: .bold))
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

// MARK: - Color Hex Helper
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
        case 8:
            (a, r, g, b) = (int >> 24, int >> 16 & 0xFF, int >> 8 & 0xFF, int & 0xFF)
        default:
            (a, r, g, b) = (255, 0, 0, 0)
        }
        self.init(.sRGB, red: Double(r) / 255, green: Double(g) / 255, blue: Double(b) / 255, opacity: Double(a) / 255)
    }
}
