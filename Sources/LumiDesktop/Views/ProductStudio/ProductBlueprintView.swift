import SwiftUI

/// Visual Game Blueprint representing Game Loop architecture, Entity Component System, Physics, and Audio.
public struct ProductBlueprintView: View {
    let projectName: String
    @Environment(\.colorScheme) private var colorScheme
    @State private var selectedScreenIndex: Int = 0
    @State private var scaffoldNotification: String? = nil

    private struct GameModuleBlueprint: Identifiable {
        let id = UUID()
        let name: String
        let icon: String
        let subtitle: String
        let components: [String]
        let status: String
        let statusColor: Color
    }

    private let gameBlueprints: [GameModuleBlueprint] = [
        GameModuleBlueprint(
            name: "60 FPS Game Loop & Render Tick",
            icon: "gauge.with.needle.fill",
            subtitle: "Fixed delta-time step, requestAnimationFrame ticker & canvas clear buffer",
            components: ["FixedTimeStep", "DeltaTimer", "CanvasRenderer", "ViewportScaler"],
            status: "60 FPS Active",
            statusColor: LumiTheme.chatGptGreen
        ),
        GameModuleBlueprint(
            name: "Player Input & Controller Substrate",
            icon: "gamecontroller.fill",
            subtitle: "WASD, Arrow keys, Touch D-Pad overlay, and HTML5 Gamepad API polling",
            components: ["KeyboardListener", "TouchVirtualDPad", "GamepadPoller", "ActionDispatcher"],
            status: "Zero-Latency Input",
            statusColor: LumiTheme.chatGptGreen
        ),
        GameModuleBlueprint(
            name: "Physics Engine & Collision Solver",
            icon: "cube.transparent.fill",
            subtitle: "Kinematic velocity, gravity acceleration, AABB bounding boxes & particle collisions",
            components: ["GravitySolver", "AABBCollision", "SpawningManager", "EntityPool"],
            status: "Physics Online",
            statusColor: LumiTheme.lumiElectric
        ),
        GameModuleBlueprint(
            name: "WebAudio Procedural Synthesizer",
            icon: "waveform.path",
            subtitle: "Real-time chiptune oscillator generation (laser, jump, coin, explosion, ambient)",
            components: ["AudioContextManager", "LaserChirpOscillator", "ExplosionNoiseGen", "BGMArpeggiator"],
            status: "Synthesized In-Memory",
            statusColor: LumiTheme.lumiAmber
        ),
        GameModuleBlueprint(
            name: "Score, Waves & Highscore State",
            icon: "trophy.fill",
            subtitle: "HUD stats, wave multiplier, health bar, game-over trigger & localStorage highscores",
            components: ["HUDOverlay", "WaveProgression", "HealthTracker", "HighscoreVault"],
            status: "Persistence Ready",
            statusColor: LumiTheme.chatGptGreen
        )
    ]

    public var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                // Header
                HStack {
                    HStack(spacing: 8) {
                        Image(systemName: "point.filled.topleft.down.curvedto.point.bottomright.up")
                            .font(.system(size: 15, weight: .bold))
                            .foregroundColor(LumiTheme.chatGptGreen)
                        Text("Game Architecture & Engine Blueprint")
                            .font(.system(size: 14, weight: .bold))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    }
                    Spacer()
                    Text("5 Core Subsystems · 60 FPS Target")
                        .font(.system(size: 11, weight: .bold, design: .monospaced))
                        .foregroundColor(LumiTheme.chatGptGreen)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 3)
                        .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
                }

                if let msg = scaffoldNotification {
                    Text(msg)
                        .font(.system(size: 11, weight: .medium))
                        .foregroundColor(LumiTheme.chatGptGreen)
                        .padding(.horizontal, 10)
                        .padding(.vertical, 4)
                        .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
                }

                // Visual Flow Graph
                VStack(spacing: 12) {
                    ForEach(Array(gameBlueprints.enumerated()), id: \.offset) { index, node in
                        VStack(spacing: 8) {
                            HStack(alignment: .top, spacing: 14) {
                                Circle()
                                    .fill(LumiTheme.chatGptGreen.opacity(0.15))
                                    .frame(width: 32, height: 32)
                                    .overlay(
                                        Image(systemName: node.icon)
                                            .font(.system(size: 13, weight: .bold))
                                            .foregroundColor(LumiTheme.chatGptGreen)
                                    )

                                VStack(alignment: .leading, spacing: 3) {
                                    HStack {
                                        Text(node.name)
                                            .font(.system(size: 13, weight: .bold))
                                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                                        Spacer()

                                        Text(node.status)
                                            .font(.system(size: 10, weight: .bold))
                                            .foregroundColor(node.statusColor)
                                            .padding(.horizontal, 6)
                                            .padding(.vertical, 2)
                                            .background(Capsule().fill(node.statusColor.opacity(0.12)))
                                    }

                                    Text(node.subtitle)
                                        .font(.system(size: 11))
                                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

                                    HStack(spacing: 4) {
                                        ForEach(node.components, id: \.self) { comp in
                                            Text(comp)
                                                .font(.system(size: 9.5, weight: .medium, design: .monospaced))
                                                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                                .padding(.horizontal, 5)
                                                .padding(.vertical, 2)
                                                .background(
                                                    RoundedRectangle(cornerRadius: 4)
                                                        .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
                                                )
                                        }
                                    }
                                    .padding(.top, 4)
                                }
                            }
                            .padding(14)
                            .background(
                                RoundedRectangle(cornerRadius: 10)
                                    .fill(colorScheme == .dark ? Color(red: 0.13, green: 0.13, blue: 0.15) : Color.white)
                            )
                            .overlay(
                                RoundedRectangle(cornerRadius: 10)
                                    .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.8)
                            )

                            if index < gameBlueprints.count - 1 {
                                Image(systemName: "arrow.down")
                                    .font(.system(size: 11, weight: .bold))
                                    .foregroundColor(LumiTheme.chatGptGreen.opacity(0.6))
                            }
                        }
                    }
                }
            }
            .padding(16)
        }
    }
}
