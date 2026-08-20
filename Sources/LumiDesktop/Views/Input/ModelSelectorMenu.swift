import SwiftUI

/// Elegant dropdown model selector menu featuring the OpenAI Codex flagship models.
public struct ModelSelectorMenu: View {
    @Binding var selectedModelId: String
    var onOpenFullBrowser: (() -> Void)? = nil

    @ObservedObject private var service = ModelProviderService.shared
    @ObservedObject private var authService = CodexAuthService.shared
    @Environment(\.colorScheme) private var colorScheme

    public init(selectedModelId: Binding<String>, onOpenFullBrowser: (() -> Void)? = nil) {
        self._selectedModelId = selectedModelId
        self.onOpenFullBrowser = onOpenFullBrowser
    }

    public var body: some View {
        Menu {
            // OpenAI Codex Flagship Models
            Section("OpenAI Codex (ChatGPT)") {
                Button(action: { select(LumiModel.gpt56Terra.id) }) {
                    Label(
                        title: { Text("\(LumiModel.gpt56Terra.name) — Balanced Reasoning (Recommended)") },
                        icon: { Image(systemName: selectedModelId == LumiModel.gpt56Terra.id ? "checkmark" : "sparkle") }
                    )
                }

                Button(action: { select(LumiModel.gpt56Luna.id) }) {
                    Label(
                        title: { Text("\(LumiModel.gpt56Luna.name) — High-Velocity (Fast)") },
                        icon: { Image(systemName: selectedModelId == LumiModel.gpt56Luna.id ? "checkmark" : "hare.fill") }
                    )
                }

                Button(action: { select(LumiModel.gpt56Sol.id) }) {
                    Label(
                        title: { Text("\(LumiModel.gpt56Sol.name) — Deep Thinking (Coding)") },
                        icon: { Image(systemName: selectedModelId == LumiModel.gpt56Sol.id ? "checkmark" : "bolt.fill") }
                    )
                }
            }

            Section("Pro Extended Reasoning") {
                Button(action: { select(LumiModel.gpt56TerraPro.id) }) {
                    Label(
                        title: { Text("\(LumiModel.gpt56TerraPro.name) — 128k Max Output") },
                        icon: { Image(systemName: selectedModelId == LumiModel.gpt56TerraPro.id ? "checkmark" : "brain") }
                    )
                }

                Button(action: { select(LumiModel.gpt56LunaPro.id) }) {
                    Label(
                        title: { Text("\(LumiModel.gpt56LunaPro.name) — High-Capacity Fast") },
                        icon: { Image(systemName: selectedModelId == LumiModel.gpt56LunaPro.id ? "checkmark" : "bolt.badge.clock.fill") }
                    )
                }

                Button(action: { select(LumiModel.gpt56SolPro.id) }) {
                    Label(
                        title: { Text("\(LumiModel.gpt56SolPro.name) — Maximum Thinking Depth") },
                        icon: { Image(systemName: selectedModelId == LumiModel.gpt56SolPro.id ? "checkmark" : "crown.fill") }
                    )
                }
            }

            Divider()

            Button(action: { onOpenFullBrowser?() }) {
                Label("Codex Intelligence Settings...", systemImage: "gearshape")
            }
        } label: {
            HStack(spacing: 5) {
                let current = service.resolveModel(for: selectedModelId)
                Circle()
                    .fill(LumiTheme.chatGptGreen)
                    .frame(width: 6, height: 6)

                Text(current.name)
                    .font(.system(size: 12.5, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .lineLimit(1)

                Image(systemName: "chevron.down")
                    .font(.system(size: 9, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            }
            .padding(.horizontal, 9)
            .padding(.vertical, 5)
            .appleGlassPill(isHovered: false)
        }
        .menuStyle(.borderlessButton)
        .fixedSize()
    }

    private func select(_ modelId: String) {
        selectedModelId = modelId
        service.activeModelId = modelId
    }
}
