import SwiftUI

/// ChatGPT-styled dropdown model selector menu with model specifications.
public struct ModelSelectorMenu: View {
    @Binding var selectedModelId: String
    @Environment(\.colorScheme) private var colorScheme

    public var body: some View {
        Menu {
            Section("OpenAI Codex (ChatGPT Plus)") {
                Button(action: { selectedModelId = LumiModel.gpt56Terra.id }) {
                    Label(
                        title: { Text("\(LumiModel.gpt56Terra.name) — 900k ctx") },
                        icon: { Image(systemName: selectedModelId == LumiModel.gpt56Terra.id ? "checkmark" : "bolt.fill") }
                    )
                }

                Button(action: { selectedModelId = LumiModel.gpt56Luna.id }) {
                    Label(
                        title: { Text("\(LumiModel.gpt56Luna.name) — High-Velocity") },
                        icon: { Image(systemName: selectedModelId == LumiModel.gpt56Luna.id ? "checkmark" : "hare.fill") }
                    )
                }
            }

            Section("Nous Research (Open Weights)") {
                Button(action: { selectedModelId = LumiModel.nousHermes405B.id }) {
                    Label(
                        title: { Text("\(LumiModel.nousHermes405B.name) — Flagship 405B") },
                        icon: { Image(systemName: selectedModelId == LumiModel.nousHermes405B.id ? "checkmark" : "brain.head.profile") }
                    )
                }

                Button(action: { selectedModelId = LumiModel.nousHermes70B.id }) {
                    Label(
                        title: { Text("\(LumiModel.nousHermes70B.name) — 70B Fast") },
                        icon: { Image(systemName: selectedModelId == LumiModel.nousHermes70B.id ? "checkmark" : "sparkle") }
                    )
                }

                Button(action: { selectedModelId = LumiModel.deepHermes8B.id }) {
                    Label(
                        title: { Text("\(LumiModel.deepHermes8B.name) — Deep Reasoning") },
                        icon: { Image(systemName: selectedModelId == LumiModel.deepHermes8B.id ? "checkmark" : "function") }
                    )
                }
            }
        } label: {
            HStack(spacing: 6) {
                Text(currentModelName)
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                Image(systemName: "chevron.down")
                    .font(.system(size: 10, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            }
            .padding(.horizontal, 10)
            .padding(.vertical, 6)
            .background(
                Capsule()
                    .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.05))
            )
        }
        .menuStyle(.borderlessButton)
        .fixedSize()
    }

    private var currentModelName: String {
        LumiModel.allPredefined.first(where: { $0.id == selectedModelId })?.name ?? selectedModelId
    }
}
