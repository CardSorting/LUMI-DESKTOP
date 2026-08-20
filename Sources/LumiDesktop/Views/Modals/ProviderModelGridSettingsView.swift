import SwiftUI
import AppKit

/// Dedicated OpenAI Codex Models & Account Dashboard.
/// 100% Zero API Key Configuration — Purely authenticated through OpenAI Codex OAuth.
public struct ProviderModelGridSettingsView: View {
    @ObservedObject private var modelService = ModelProviderService.shared
    @ObservedObject private var authService = CodexAuthService.shared
    @Environment(\.colorScheme) private var colorScheme

    @State private var selectedEffort: String = "medium"
    @State private var showSavedBanner: Bool = false

    public init() {}

    public var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                // Header Banner
                headerCard

                // OpenAI Codex OAuth Account Card
                accountStatusCard

                // Active Model Selection & Reasoning Configuration
                reasoningConfigCard

                // Flagship Codex Models Grid
                codexModelsSection
            }
            .padding(20)
        }
        .background(
            VisualEffectBlur(material: .sidebar, blendingMode: .behindWindow, state: .active)
                .overlay(
                    colorScheme == .dark
                        ? Color(red: 0.08, green: 0.08, blue: 0.10).opacity(0.85)
                        : Color.white.opacity(0.85)
                )
        )
        .onAppear {
            authService.refreshStatus()
            selectedEffort = modelService.reasoningEffort
        }
    }

    // MARK: - Header Banner

    private var headerCard: some View {
        HStack(spacing: 14) {
            ZStack {
                Circle()
                    .fill(LinearGradient(colors: [LumiTheme.chatGptGreen, LumiTheme.lumiElectric], startPoint: .topLeading, endPoint: .bottomTrailing))
                    .frame(width: 48, height: 48)

                Image(systemName: "sparkles")
                    .font(.system(size: 24, weight: .bold))
                    .foregroundColor(.white)
            }

            VStack(alignment: .leading, spacing: 3) {
                HStack(spacing: 8) {
                    Text("OpenAI Codex Intelligence")
                        .font(.system(size: 18, weight: .bold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                    Text("Zero Configuration")
                        .font(.system(size: 10.5, weight: .bold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                        .padding(.horizontal, 7)
                        .padding(.vertical, 2.5)
                        .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.15)))
                }

                Text("Direct live connection to OpenAI Codex via native OAuth subscription. No API keys required.")
                    .font(.system(size: 12))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }

            Spacer()
        }
        .padding(16)
        .background(
            RoundedRectangle(cornerRadius: 12, style: .continuous)
                .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))
                .overlay(
                    RoundedRectangle(cornerRadius: 12, style: .continuous)
                        .stroke(LumiTheme.chatGptGreen.opacity(0.2), lineWidth: 1)
                )
        )
    }

    // MARK: - Account Status Card

    private var accountStatusCard: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Text("AUTHENTICATION & SUBSCRIPTION")
                    .font(.system(size: 10.5, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                Spacer()

                HStack(spacing: 6) {
                    Circle()
                        .fill(authService.profile.isAuthenticated ? Color.green : Color.orange)
                        .frame(width: 8, height: 8)
                    Text(authService.profile.isAuthenticated ? "Synchronized" : "Signed Out")
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundColor(authService.profile.isAuthenticated ? .green : .orange)
                }
                .padding(.horizontal, 8)
                .padding(.vertical, 3)
                .background(Capsule().fill((authService.profile.isAuthenticated ? Color.green : Color.orange).opacity(0.12)))
            }

            HStack(spacing: 16) {
                VStack(alignment: .leading, spacing: 4) {
                    Text("Account")
                        .font(.system(size: 10.5))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    Text(authService.profile.email)
                        .font(.system(size: 13, weight: .semibold, design: .monospaced))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                }

                Divider().frame(height: 28).opacity(0.2)

                VStack(alignment: .leading, spacing: 4) {
                    Text("Plan Tier")
                        .font(.system(size: 10.5))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    Text(authService.profile.planType)
                        .font(.system(size: 13, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }

                Divider().frame(height: 28).opacity(0.2)

                VStack(alignment: .leading, spacing: 4) {
                    Text("Active Engine")
                        .font(.system(size: 10.5))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    Text(modelService.activeModelId)
                        .font(.system(size: 13, weight: .semibold, design: .monospaced))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                }

                Spacer()

                HStack(spacing: 8) {
                    Button(action: {
                        authService.refreshStatus()
                    }) {
                        Label("Refresh", systemImage: "arrow.clockwise")
                            .font(.system(size: 11, weight: .medium))
                    }

                    if authService.profile.isAuthenticated {
                        Button(action: {
                            authService.logout()
                        }) {
                            Text("Sign Out")
                                .font(.system(size: 11, weight: .medium))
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
                    }
                }
            }
        }
        .padding(14)
        .background(
            RoundedRectangle(cornerRadius: 10, style: .continuous)
                .fill(colorScheme == .dark ? Color.white.opacity(0.03) : Color.black.opacity(0.02))
        )
    }

    // MARK: - Reasoning & Thinking Configuration Card

    private var reasoningConfigCard: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("REASONING & THINKING BUDGET")
                .font(.system(size: 10.5, weight: .bold))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            HStack(spacing: 20) {
                VStack(alignment: .leading, spacing: 6) {
                    Text("Reasoning Effort")
                        .font(.system(size: 12, weight: .medium))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                    Picker("", selection: $selectedEffort) {
                        Text("Low (Fastest)").tag("low")
                        Text("Medium (Balanced)").tag("medium")
                        Text("High (Deep Thinking)").tag("high")
                    }
                    .pickerStyle(.segmented)
                    .frame(width: 280)
                    .onChange(of: selectedEffort) { _, newVal in
                        modelService.reasoningEffort = newVal
                    }
                }

                Divider().frame(height: 36).opacity(0.2)

                VStack(alignment: .leading, spacing: 6) {
                    HStack {
                        Text("Thinking Token Budget")
                            .font(.system(size: 12, weight: .medium))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                        Spacer()
                        Text("\(modelService.thinkingBudgetTokens) tokens")
                            .font(.system(size: 11.5, weight: .bold, design: .monospaced))
                            .foregroundColor(LumiTheme.chatGptGreen)
                    }

                    Slider(
                        value: Binding(
                            get: { Double(modelService.thinkingBudgetTokens) },
                            set: { modelService.thinkingBudgetTokens = Int($0) }
                        ),
                        in: 1024...64000,
                        step: 1024
                    )
                }
            }
        }
        .padding(14)
        .background(
            RoundedRectangle(cornerRadius: 10, style: .continuous)
                .fill(colorScheme == .dark ? Color.white.opacity(0.03) : Color.black.opacity(0.02))
        )
    }

    // MARK: - Codex Models Grid

    private var codexModelsSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("OPENAI CODEX FLAGSHIP MODELS")
                .font(.system(size: 10.5, weight: .bold))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            LazyVGrid(columns: [GridItem(.flexible(), spacing: 12), GridItem(.flexible(), spacing: 12)], spacing: 12) {
                ForEach(ModelProviderService.coreCodexModels) { model in
                    codexModelCard(model)
                }
            }
        }
    }

    private func codexModelCard(_ model: LumiModel) -> some View {
        let isActive = modelService.activeModelId == model.id

        return VStack(alignment: .leading, spacing: 10) {
            HStack(alignment: .top) {
                VStack(alignment: .leading, spacing: 2) {
                    HStack(spacing: 6) {
                        Text(model.name)
                            .font(.system(size: 14, weight: .bold))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                        if isActive {
                            Text("ACTIVE")
                                .font(.system(size: 9.5, weight: .bold))
                                .foregroundColor(.white)
                                .padding(.horizontal, 6)
                                .padding(.vertical, 2)
                                .background(Capsule().fill(LumiTheme.chatGptGreen))
                        }
                    }

                    Text(model.id)
                        .font(.system(size: 10.5, design: .monospaced))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }

                Spacer()

                Button(action: {
                    modelService.toggleFavorite(modelId: model.id)
                }) {
                    Image(systemName: modelService.isFavorite(modelId: model.id) ? "star.fill" : "star")
                        .foregroundColor(modelService.isFavorite(modelId: model.id) ? .yellow : LumiTheme.textTertiary(for: colorScheme))
                        .font(.system(size: 13))
                }
                .buttonStyle(.plain)
            }

            Text(model.description)
                .font(.system(size: 11.5))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                .lineLimit(2)
                .fixedSize(horizontal: false, vertical: true)

            HStack(spacing: 8) {
                HStack(spacing: 3) {
                    Image(systemName: "doc.text.fill")
                        .font(.system(size: 9))
                    Text("\(model.contextFormatted) context")
                        .font(.system(size: 10, weight: .medium))
                }
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                Spacer()

                Button(action: {
                    modelService.activeModelId = model.id
                }) {
                    Text(isActive ? "Selected" : "Use Model")
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundColor(isActive ? .white : LumiTheme.chatGptGreen)
                        .padding(.horizontal, 10)
                        .padding(.vertical, 3.5)
                        .background(
                            Capsule().fill(isActive ? LumiTheme.chatGptGreen : LumiTheme.chatGptGreen.opacity(0.12))
                        )
                }
                .buttonStyle(.plain)
            }
        }
        .padding(12)
        .background(
            RoundedRectangle(cornerRadius: 10, style: .continuous)
                .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))
                .overlay(
                    RoundedRectangle(cornerRadius: 10, style: .continuous)
                        .stroke(isActive ? LumiTheme.chatGptGreen : Color.clear, lineWidth: 1.5)
                )
        )
    }
}
