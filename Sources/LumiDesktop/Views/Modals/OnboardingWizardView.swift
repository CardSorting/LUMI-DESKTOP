import SwiftUI

/// Welcoming 3-step first-run onboarding wizard for LUMI AI Game Studio.
public struct OnboardingWizardView: View {
    let onFinish: (AssistantPersona) -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var currentStep: Int = 0
    @State private var selectedPersona: AssistantPersona = .gameDirector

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
                        Text(currentStep == 2 ? "Enter Game Studio" : "Continue")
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
                    Image(systemName: "gamecontroller.fill")
                        .font(.system(size: 30, weight: .bold))
                        .foregroundColor(.white)
                )
                .shadow(color: LumiTheme.chatGptGreen.opacity(0.4), radius: 12, x: 0, y: 4)

            Text("Meet LUMI AI Game Studio")
                .font(.system(size: 26, weight: .bold))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Text("Your autonomous AI Game Studio. Create, play, tune, and release 2D and 3D games in real-time purely with Voice (⌘⇧V) or Chat.")
                .font(.system(size: 14))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                .multilineTextAlignment(.center)
                .lineSpacing(4)
                .frame(maxWidth: 460)
        }
        .padding(.horizontal, 20)
    }

    // MARK: - Step 2: Game Studio Capabilities
    private var privateEngineStep: some View {
        VStack(spacing: 18) {
            Image(systemName: "sparkles.tv.fill")
                .font(.system(size: 48))
                .foregroundColor(LumiTheme.chatGptGreen)

            Text("Next-Gen Autonomous Game Production")
                .font(.system(size: 22, weight: .bold))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            VStack(alignment: .leading, spacing: 12) {
                benefitRow(icon: "mic.fill", title: "Pure Voice & Chat Driven", description: "Design mechanics, physics, and shaders simply by speaking (⌘⇧V) or chatting.")
                benefitRow(icon: "bolt.fill", title: "60 FPS Game Engine Pipeline", description: "Phaser 3, Three.js 3D, Kaboom, Pixi, Babylon 3D, Raylib C++ WASM, and WebAudio.")
                benefitRow(icon: "iphone.radiowaves.left.and.right", title: "1-Click Mobile Play & QR", description: "Play your games instantly on iPad or iPhone over local WiFi with touch controls.")
            }
            .frame(maxWidth: 460)
        }
        .padding(.horizontal, 20)
    }

    // MARK: - Step 3: Choose Persona
    private var personaStep: some View {
        VStack(spacing: 14) {
            Text("Choose Your Lead AI Game Role")
                .font(.system(size: 22, weight: .bold))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Text("Select your primary AI collaborator. You can switch roles anytime.")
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
                                    .font(.system(size: 12, weight: .semibold))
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
