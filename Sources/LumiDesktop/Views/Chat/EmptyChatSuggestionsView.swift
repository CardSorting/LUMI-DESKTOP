import SwiftUI

public struct EmptyChatSuggestionsView: View {
    let onSelectPrompt: (String) -> Void
    @Environment(\.colorScheme) private var colorScheme
    @State private var hoveredPromptId: Int? = nil

    private struct QuickPrompt: Identifiable {
        let id: Int
        let title: String
        let description: String
        let icon: String
        let prompt: String
    }

    private let prompts: [QuickPrompt] = [
        QuickPrompt(
            id: 1,
            title: "3D Cyberpunk Hover Racer",
            description: "Three.js 3D physics, camera controls, speed boost & neon lighting",
            icon: "cube.transparent",
            prompt: "Create a 3D Cyberpunk Hovercraft Racer with Three.js, dynamic orbital cameras, speed boosts, and particle trails."
        ),
        QuickPrompt(
            id: 2,
            title: "16-Bit Retro Platformer",
            description: "Phaser 3 / Kaboom physics, double jumps, collectibles & enemy AI",
            icon: "sparkles.tv.fill",
            prompt: "Scaffold a playable 16-bit retro arcade platformer with smooth physics, coin collectibles, and chiptune sound effects."
        ),
        QuickPrompt(
            id: 3,
            title: "Raylib C++ WASM Dogfight",
            description: "Native C++ WebAssembly space dogfight with laser cannons & shields",
            icon: "gamecontroller.fill",
            prompt: "Build a Raylib 5.0 C++ WASM Space Dogfight game with asteroid fields, laser blasters, and real-time physics tuning."
        ),
        QuickPrompt(
            id: 4,
            title: "Isometric Roguelike Dungeon",
            description: "2.5D grid combat, sword attacks, procedural rooms & loot chests",
            icon: "shield.lefthalf.filled",
            prompt: "Create a 2D isometric dungeon crawler RPG with grid movement, sword melee attacks, loot chests, and health HUD."
        )
    ]

    public var body: some View {
        VStack(spacing: 24) {
            Spacer()

            // Minimalist Logo & Heading
            VStack(spacing: 12) {
                ZStack {
                    Circle()
                        .fill(LumiTheme.chatGptGreen.opacity(0.12))
                        .frame(width: 52, height: 52)

                    Image(systemName: "gamecontroller.fill")
                        .font(.system(size: 24, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }

                VStack(spacing: 4) {
                    Text("LUMI AI Game Studio")
                        .font(.system(size: 22, weight: .bold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                    Text("Prompt your autonomous game engine with Voice (⌘⇧V) or Chat.")
                        .font(.system(size: 13))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }
            }

            // Clean, Flat 2x2 Prompt Grid
            LazyVGrid(columns: [GridItem(.flexible(), spacing: 10), GridItem(.flexible(), spacing: 10)], spacing: 10) {
                ForEach(prompts) { item in
                    Button(action: { onSelectPrompt(item.prompt) }) {
                        VStack(alignment: .leading, spacing: 4) {
                            HStack(spacing: 6) {
                                Image(systemName: item.icon)
                                    .font(.system(size: 12, weight: .medium))
                                    .foregroundColor(LumiTheme.chatGptGreen)

                                Text(item.title)
                                    .font(.system(size: 12, weight: .semibold))
                                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                            }

                            Text(item.description)
                                .font(.system(size: 11))
                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                .lineLimit(2)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(12)
                        .background(
                            RoundedRectangle(cornerRadius: 8)
                                .fill(colorScheme == .dark ? Color.white.opacity(hoveredPromptId == item.id ? 0.06 : 0.03) : Color.black.opacity(hoveredPromptId == item.id ? 0.04 : 0.02))
                        )
                        .overlay(
                            RoundedRectangle(cornerRadius: 8)
                                .stroke(
                                    hoveredPromptId == item.id ? LumiTheme.chatGptGreen.opacity(0.4) : LumiTheme.border(for: colorScheme),
                                    lineWidth: 0.8
                                )
                        )
                    }
                    .buttonStyle(.plain)
                    .onHover { hovering in
                        hoveredPromptId = hovering ? item.id : nil
                    }
                }
            }
            .frame(maxWidth: 540)

            Spacer()
        }
        .padding(.horizontal, 24)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
    }
}
