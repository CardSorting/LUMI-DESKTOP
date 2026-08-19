import SwiftUI

/// State enum representing the active voice interaction phase.
public enum VoiceOrbState {
    case idle
    case listening(audioLevel: Float)
    case thinking
    case speaking(waveformLevel: Float)

    public var statusTitle: String {
        switch self {
        case .idle: return "Ready · Tap to speak"
        case .listening: return "Listening to you..."
        case .thinking: return "LUMI is thinking..."
        case .speaking: return "LUMI is speaking..."
        }
    }

    public var primaryColors: [Color] {
        switch self {
        case .idle:
            return [Color(white: 0.45), Color(white: 0.28)]
        case .listening:
            return [Color(red: 1.0, green: 0.23, blue: 0.19), Color(red: 1.0, green: 0.58, blue: 0.0)]
        case .thinking:
            return [Color(red: 0.23, green: 0.51, blue: 0.96), Color(red: 0.55, green: 0.36, blue: 0.96)]
        case .speaking:
            return [Color(red: 0.06, green: 0.64, blue: 0.50), Color(red: 0.0, green: 0.82, blue: 0.71)]
        }
    }

    public var energyLevel: Float {
        switch self {
        case .idle: return 0.05
        case .listening(let lvl): return min(max(lvl, 0.1), 1.0)
        case .thinking: return 0.45
        case .speaking(let lvl): return min(max(lvl, 0.2), 1.0)
        }
    }
}

/// World-class Harmonic Particle & Soundwave Mesh Orb (ChatGPT macOS & Gemini Live style).
public struct HarmonicSoundOrbView: View {
    let state: VoiceOrbState
    let onTap: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var isPulsing: Bool = false
    @State private var rotationAngle: Double = 0

    public init(state: VoiceOrbState, onTap: @escaping () -> Void) {
        self.state = state
        self.onTap = onTap
    }

    private var energy: CGFloat {
        CGFloat(state.energyLevel)
    }

    private var colors: [Color] {
        state.primaryColors
    }

    public var body: some View {
        ZStack {
            // Background Ambient Glow Aura
            Circle()
                .fill(
                    RadialGradient(
                        colors: [colors[0].opacity(0.35 * Double(energy) + 0.15), Color.clear],
                        center: .center,
                        startRadius: 10,
                        endRadius: 90 + energy * 50
                    )
                )
                .frame(width: 200 + energy * 70, height: 200 + energy * 70)
                .blur(radius: 20)

            // Outer Fluid Harmonic Concentric Waveform Rings
            Circle()
                .stroke(
                    AngularGradient(
                        colors: [colors[0].opacity(0.6), colors[1].opacity(0.3), colors[0].opacity(0.6)],
                        center: .center,
                        startAngle: .degrees(rotationAngle),
                        endAngle: .degrees(rotationAngle + 360)
                    ),
                    lineWidth: 2.0
                )
                .frame(width: 140 + energy * 40, height: 140 + energy * 40)
                .scaleEffect(isPulsing ? 1.05 : 0.95)
                .rotationEffect(.degrees(rotationAngle))
                .animation(.easeInOut(duration: 1.5).repeatForever(autoreverses: true), value: isPulsing)

            Circle()
                .stroke(
                    AngularGradient(
                        colors: [colors[1].opacity(0.5), colors[0].opacity(0.2), colors[1].opacity(0.5)],
                        center: .center,
                        startAngle: .degrees(-rotationAngle),
                        endAngle: .degrees(-rotationAngle + 360)
                    ),
                    lineWidth: 1.5
                )
                .frame(width: 115 + energy * 30, height: 115 + energy * 30)
                .scaleEffect(isPulsing ? 0.96 : 1.04)
                .rotationEffect(.degrees(-rotationAngle))
                .animation(.easeInOut(duration: 1.2).repeatForever(autoreverses: true), value: isPulsing)

            // Center Main Interactive Orb Button
            Button(action: onTap) {
                ZStack {
                    // Glossy Gradient Base
                    Circle()
                        .fill(
                            LinearGradient(
                                colors: colors,
                                startPoint: .topLeading,
                                endPoint: .bottomTrailing
                            )
                        )
                        .frame(width: 82, height: 82)
                        .shadow(color: colors[0].opacity(0.5), radius: 18, x: 0, y: 6)

                    // Internal Shimmer Reflection
                    Circle()
                        .stroke(
                            LinearGradient(
                                colors: [Color.white.opacity(0.7), Color.clear],
                                startPoint: .topLeading,
                                endPoint: .center
                            ),
                            lineWidth: 1.5
                        )
                        .frame(width: 80, height: 80)

                    // Center Reactive Icon
                    centerIcon
                }
            }
            .buttonStyle(.plain)
            .scaleEffect(1.0 + (Double(energy) * 0.08))
            .animation(.spring(response: 0.2, dampingFraction: 0.65), value: energy)
        }
        .frame(width: 260, height: 200)
        .onAppear {
            isPulsing = true
            withAnimation(.linear(duration: 12.0).repeatForever(autoreverses: false)) {
                rotationAngle = 360
            }
        }
    }

    @ViewBuilder
    private var centerIcon: some View {
        switch state {
        case .idle:
            Image(systemName: "mic.fill")
                .font(.system(size: 30, weight: .bold))
                .foregroundColor(.white)
        case .listening:
            HStack(spacing: 3) {
                ForEach(0..<4) { i in
                    RoundedRectangle(cornerRadius: 1.5)
                        .fill(Color.white)
                        .frame(width: 3.5, height: CGFloat(10 + (i % 2 == 0 ? state.energyLevel * 22 : state.energyLevel * 16)))
                        .animation(.easeInOut(duration: 0.08), value: state.energyLevel)
                }
            }
        case .thinking:
            ProgressView()
                .scaleEffect(1.3)
                .colorInvert()
        case .speaking:
            Image(systemName: "waveform")
                .font(.system(size: 32, weight: .bold))
                .foregroundColor(.white)
        }
    }
}
