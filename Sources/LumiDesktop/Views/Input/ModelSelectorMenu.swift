import SwiftUI

/// ChatGPT & Claude inspired dropdown model selector menu with quick switch favorites,
/// provider badges, and 1-click access to the full 300+ model browser.
public struct ModelSelectorMenu: View {
    @Binding var selectedModelId: String
    var onOpenFullBrowser: (() -> Void)? = nil

    @ObservedObject private var service = ModelProviderService.shared
    @Environment(\.colorScheme) private var colorScheme

    public init(selectedModelId: Binding<String>, onOpenFullBrowser: (() -> Void)? = nil) {
        self._selectedModelId = selectedModelId
        self.onOpenFullBrowser = onOpenFullBrowser
    }

    public var body: some View {
        Menu {
            // Intent Quick Presets (Approachable for Everyone)
            Section("⚡ Quick Modes (Recommended)") {
                Button(action: { select(LumiModel.gpt56Luna.id) }) {
                    Label(
                        title: { Text("⚡ Quick & Snappy (Everyday Answers)") },
                        icon: { Image(systemName: selectedModelId == LumiModel.gpt56Luna.id ? "checkmark" : "bolt.fill") }
                    )
                }

                Button(action: { select(LumiModel.claude37Sonnet.id) }) {
                    Label(
                        title: { Text("🧠 Deep Thinking (Complex Reasoning)") },
                        icon: { Image(systemName: selectedModelId == LumiModel.claude37Sonnet.id ? "checkmark" : "brain") }
                    )
                }

                Button(action: { select(LumiModel.claude35Sonnet.id) }) {
                    Label(
                        title: { Text("💻 App & Code Builder (Full-Stack)") },
                        icon: { Image(systemName: selectedModelId == LumiModel.claude35Sonnet.id ? "checkmark" : "curlybraces") }
                    )
                }

                Button(action: { select(LumiModel.ollamaDeepSeekR1.id) }) {
                    Label(
                        title: { Text("🏠 100% Private Mac (Offline Local)") },
                        icon: { Image(systemName: selectedModelId == LumiModel.ollamaDeepSeekR1.id ? "checkmark" : "macmini.fill") }
                    )
                }
            }

            Divider()

            // Pinned Star Favorites
            let favorites = service.allAvailableModels.filter { service.isFavorite(modelId: $0.id) }
            if !favorites.isEmpty {
                Section("⭐ Star Favorites") {
                    ForEach(favorites) { model in
                        Button(action: { selectedModelId = model.id; service.activeModelId = model.id }) {
                            Label(
                                title: { Text("\(model.name) — \(model.contextFormatted)") },
                                icon: { Image(systemName: selectedModelId == model.id ? "checkmark" : "star.fill") }
                            )
                        }
                    }
                }
            }

            // OpenAI Codex (ChatGPT Plus)
            Section("OpenAI Codex OAuth") {
                Button(action: { select(LumiModel.gpt56Terra.id) }) {
                    Label(
                        title: { Text("\(LumiModel.gpt56Terra.name) — 900k ctx") },
                        icon: { Image(systemName: selectedModelId == LumiModel.gpt56Terra.id ? "checkmark" : "bolt.fill") }
                    )
                }

                Button(action: { select(LumiModel.gpt56Luna.id) }) {
                    Label(
                        title: { Text("\(LumiModel.gpt56Luna.name) — High-Velocity") },
                        icon: { Image(systemName: selectedModelId == LumiModel.gpt56Luna.id ? "checkmark" : "hare.fill") }
                    )
                }
            }

            // Anthropic Claude
            Section("Anthropic Claude") {
                Button(action: { select(LumiModel.claude37Sonnet.id) }) {
                    Label(
                        title: { Text("\(LumiModel.claude37Sonnet.name) — Hybrid Thinking") },
                        icon: { Image(systemName: selectedModelId == LumiModel.claude37Sonnet.id ? "checkmark" : "brain") }
                    )
                }

                Button(action: { select(LumiModel.claude35Sonnet.id) }) {
                    Label(
                        title: { Text("\(LumiModel.claude35Sonnet.name) — Coding Precision") },
                        icon: { Image(systemName: selectedModelId == LumiModel.claude35Sonnet.id ? "checkmark" : "curlybraces") }
                    )
                }
            }

            // DeepSeek & Reasoning
            Section("DeepSeek & Open Reasoning") {
                Button(action: { select(LumiModel.deepseekR1.id) }) {
                    Label(
                        title: { Text("\(LumiModel.deepseekR1.name) — 671B CoT") },
                        icon: { Image(systemName: selectedModelId == LumiModel.deepseekR1.id ? "checkmark" : "brain.head.profile") }
                    )
                }

                Button(action: { select(LumiModel.deepseekChat.id) }) {
                    Label(
                        title: { Text("\(LumiModel.deepseekChat.name) — Ultra-Fast V3") },
                        icon: { Image(systemName: selectedModelId == LumiModel.deepseekChat.id ? "checkmark" : "sparkle") }
                    )
                }
            }

            // Google Gemini & Local
            Section("Google Gemini & Local Ollama") {
                Button(action: { select(LumiModel.gemini25Pro.id) }) {
                    Label(
                        title: { Text("\(LumiModel.gemini25Pro.name) — 2M ctx") },
                        icon: { Image(systemName: selectedModelId == LumiModel.gemini25Pro.id ? "checkmark" : "sparkles") }
                    )
                }

                Button(action: { select(LumiModel.ollamaDeepSeekR1.id) }) {
                    Label(
                        title: { Text("\(LumiModel.ollamaDeepSeekR1.name) — Local Mac") },
                        icon: { Image(systemName: selectedModelId == LumiModel.ollamaDeepSeekR1.id ? "checkmark" : "macmini.fill") }
                    )
                }
            }

            Divider()

            // Open Full Browser Action
            Button(action: { onOpenFullBrowser?() }) {
                Label("Browse All 300+ Models & Providers...", systemImage: "square.grid.2x2")
            }
        } label: {
            HStack(spacing: 5) {
                let current = service.resolveModel(for: selectedModelId)
                Circle()
                    .fill(Color(hex: current.provider.brandColorHex))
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
            .background(
                Capsule()
                    .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.05))
            )
            .overlay(
                Capsule()
                    .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.5)
            )
        }
        .menuStyle(.borderlessButton)
        .fixedSize()
    }

    private func select(_ modelId: String) {
        selectedModelId = modelId
        service.activeModelId = modelId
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
