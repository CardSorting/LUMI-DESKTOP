import SwiftUI

/// Welcoming 3-step first-run onboarding wizard for non-technical users.
public struct OnboardingWizardView: View {
    let onFinish: (AssistantPersona) -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var currentStep: Int = 0
    @State private var selectedPersona: AssistantPersona = .general

    public var body: some View {
        VStack(spacing: 0) {
            // Top Progress Bar
            HStack(spacing: 6) {
                ForEach(0..<3, id: \.self) { index in
                    Capsule()
                        .fill(index <= currentStep ? LumiTheme.chatGptGreen : (colorScheme == .dark ? Color.white.opacity(0.1) : Color.black.opacity(0.08)))
                        .frame(height: 4)
                }
            }
            .padding(.horizontal, 32)
            .padding(.top, 24)

            Spacer()

            // Step Content
            Group {
                if currentStep == 0 {
                    welcomeStep
                } else if currentStep == 1 {
                    privateEngineStep
                } else {
                    personaStep
                }
            }
            .transition(.asymmetric(insertion: .move(edge: .trailing).combined(with: .opacity),
                                   removal: .move(edge: .leading).combined(with: .opacity)))

            Spacer()

            // Footer Navigation Buttons
            HStack {
                if currentStep > 0 {
                    Button(action: {
                        withAnimation(LumiTheme.smoothSpring) {
                            currentStep -= 1
                        }
                    }) {
                        Text("Back")
                            .font(.system(size: 13, weight: .medium))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                            .padding(.horizontal, 16)
                            .padding(.vertical, 8)
                    }
                    .buttonStyle(.plain)
                }

                Spacer()

                Button(action: {
                    if currentStep < 2 {
                        withAnimation(LumiTheme.smoothSpring) {
                            currentStep += 1
                        }
                    } else {
                        onFinish(selectedPersona)
                    }
                }) {
                    HStack(spacing: 6) {
                        Text(currentStep == 2 ? "Get Started" : "Continue")
                            .font(.system(size: 13, weight: .semibold))
                        Image(systemName: "arrow.right")
                            .font(.system(size: 12, weight: .bold))
                    }
                    .foregroundColor(.white)
                    .padding(.horizontal, 20)
                    .padding(.vertical, 10)
                    .background(
                        Capsule()
                            .fill(LinearGradient(colors: [LumiTheme.chatGptGreen, LumiTheme.lumiElectric], startPoint: .leading, endPoint: .trailing))
                    )
                    .shadow(color: LumiTheme.chatGptGreen.opacity(0.3), radius: 8, x: 0, y: 3)
                }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 32)
            .padding(.bottom, 24)
        }
        .frame(width: 580, height: 500)
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color.white)
    }

    // MARK: - Step 1: Welcome
    private var welcomeStep: some View {
        VStack(spacing: 16) {
            Circle()
                .fill(LinearGradient(colors: [LumiTheme.chatGptGreen, LumiTheme.lumiElectric], startPoint: .topLeading, endPoint: .bottomTrailing))
                .frame(width: 64, height: 64)
                .overlay(
                    Image(systemName: "sparkles")
                        .font(.system(size: 30, weight: .bold))
                        .foregroundColor(.white)
                )
                .shadow(color: LumiTheme.chatGptGreen.opacity(0.4), radius: 12, x: 0, y: 4)

            Text("Meet LUMI")
                .font(.system(size: 26, weight: .bold))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Text("Your lightning-fast, private autonomous AI desktop companion. Engineered for clarity, deep thinking, and effortless everyday productivity.")
                .font(.system(size: 14))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                .multilineTextAlignment(.center)
                .lineSpacing(4)
                .frame(maxWidth: 440)
        }
        .padding(.horizontal, 20)
    }

    // MARK: - Step 2: Public NPM Engine & Auto-Sync
    private var privateEngineStep: some View {
        VStack(spacing: 18) {
            Image(systemName: "icloud.and.arrow.down.fill")
                .font(.system(size: 48))
                .foregroundColor(LumiTheme.chatGptGreen)

            Text("Public NPM Engine & Auto-Sync")
                .font(.system(size: 22, weight: .bold))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            VStack(alignment: .leading, spacing: 12) {
                benefitRow(icon: "arrow.triangle.2.circlepath", title: "Always Up to Date", description: "Auto-syncs public lumi-joy updates directly from npm without app reinstalls.")
                benefitRow(icon: "bolt.fill", title: "Sub-Millisecond Speed", description: "Built with game-engine architecture for instant deterministic responses.")
                benefitRow(icon: "clock.arrow.circlepath", title: "Time Travel & Undo", description: "Rewind any turn at any point with frame-perfect precision.")
            }
            .frame(maxWidth: 460)
        }
        .padding(.horizontal, 20)
    }

    // MARK: - Step 3: Choose Persona
    private var personaStep: some View {
        VStack(spacing: 14) {
            Text("Choose Your Assistant Style")
                .font(.system(size: 22, weight: .bold))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Text("You can change this anytime from the sidebar or settings.")
                .font(.system(size: 12))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

            LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 10) {
                ForEach(AssistantPersona.allPersonas) { persona in
                    Button(action: { selectedPersona = persona }) {
                        HStack(spacing: 10) {
                            Image(systemName: persona.icon)
                                .font(.system(size: 16, weight: .semibold))
                                .foregroundColor(selectedPersona.id == persona.id ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                                .frame(width: 28, height: 28)
                                .background(Circle().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))

                            VStack(alignment: .leading, spacing: 2) {
                                Text(persona.name)
                                    .font(.system(size: 12.5, weight: .semibold))
                                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                                Text(persona.tagline)
                                    .font(.system(size: 10))
                                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                    .lineLimit(2)
                            }
                            Spacer()
                        }
                        .padding(10)
                        .background(
                            RoundedRectangle(cornerRadius: 10, style: .continuous)
                                .fill(selectedPersona.id == persona.id ? LumiTheme.chatGptGreen.opacity(0.12) : (colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02)))
                        )
                        .overlay(
                            RoundedRectangle(cornerRadius: 10, style: .continuous)
                                .stroke(selectedPersona.id == persona.id ? LumiTheme.chatGptGreen : LumiTheme.border(for: colorScheme), lineWidth: selectedPersona.id == persona.id ? 1.4 : 0.6)
                        )
                    }
                    .buttonStyle(.plain)
                }
            }
            .frame(maxWidth: 480)
        }
        .padding(.horizontal, 20)
    }

    private func benefitRow(icon: String, title: String, description: String) -> some View {
        HStack(alignment: .top, spacing: 12) {
            Image(systemName: icon)
                .font(.system(size: 16, weight: .semibold))
                .foregroundColor(LumiTheme.chatGptGreen)
                .frame(width: 24)

            VStack(alignment: .leading, spacing: 2) {
                Text(title)
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                Text(description)
                    .font(.system(size: 12))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }
        }
    }
}
