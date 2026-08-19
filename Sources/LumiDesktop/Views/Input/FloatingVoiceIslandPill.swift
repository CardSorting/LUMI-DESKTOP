import SwiftUI

/// Floating Dynamic Island Voice Pill (ChatGPT macOS & Apple Intelligence style)
/// allowing persistent, hands-free voice interaction across all views and chats.
public struct FloatingVoiceIslandPill: View {
    @Binding var isExpandedToFullRoom: Bool
    @Binding var isVoiceSessionActive: Bool

    @ObservedObject private var speechService = SpeechToTextService.shared
    @ObservedObject private var speechSynth = GoogleAudioSpeechService.shared
    @Environment(\.colorScheme) private var colorScheme
    @State private var isHovered: Bool = false

    public init(isExpandedToFullRoom: Binding<Bool>, isVoiceSessionActive: Binding<Bool>) {
        self._isExpandedToFullRoom = isExpandedToFullRoom
        self._isVoiceSessionActive = isVoiceSessionActive
    }

    public var body: some View {
        HStack(spacing: 10) {
            // Mini Harmonic Audio Indicator
            Button(action: toggleMicOrInterrupt) {
                HStack(spacing: 2.5) {
                    ForEach(0..<4) { i in
                        RoundedRectangle(cornerRadius: 1)
                            .fill(indicatorColor)
                            .frame(width: 2.5, height: CGFloat(6 + (i % 2 == 0 ? currentAudioLevel * 14 : currentAudioLevel * 9)))
                            .animation(.easeInOut(duration: 0.08), value: currentAudioLevel)
                    }
                }
                .frame(width: 18, height: 18)
            }
            .buttonStyle(.plain)

            // Dynamic Rolling Status / Karaoke Text
            Button(action: { isExpandedToFullRoom = true }) {
                VStack(alignment: .leading, spacing: 1) {
                    HStack(spacing: 4) {
                        Circle()
                            .fill(indicatorColor)
                            .frame(width: 5, height: 5)
                        Text(statusHeading)
                            .font(.system(size: 9.5, weight: .bold, design: .rounded))
                            .foregroundColor(indicatorColor)
                    }

                    Text(activeTranscriptSnippet)
                        .font(.system(size: 11, weight: .medium))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                        .lineLimit(1)
                        .frame(maxWidth: 240, alignment: .leading)
                }
            }
            .buttonStyle(.plain)

            // Expand to Full Room Button
            Button(action: { isExpandedToFullRoom = true }) {
                Image(systemName: "arrow.up.left.and.arrow.down.right")
                    .font(.system(size: 10, weight: .bold))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }
            .buttonStyle(.plain)
            .help("Expand to full Voice & Karaoke Room")

            // End Voice Session (X)
            Button(action: endSession) {
                Image(systemName: "xmark.circle.fill")
                    .font(.system(size: 12))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            }
            .buttonStyle(.plain)
            .help("End voice conversation")
        }
        .padding(.horizontal, 12)
        .padding(.vertical, 7)
        .background(
            Capsule()
                .fill(colorScheme == .dark ? Color(red: 0.15, green: 0.15, blue: 0.17) : Color.white)
                .shadow(color: indicatorColor.opacity(colorScheme == .dark ? 0.35 : 0.2), radius: 12, x: 0, y: 4)
        )
        .overlay(
            Capsule()
                .stroke(indicatorColor.opacity(0.4), lineWidth: 1)
        )
        .onHover { isHovered = $0 }
        .transition(.move(edge: .top).combined(with: .opacity))
    }

    private var currentAudioLevel: Float {
        if speechService.isListening {
            return speechService.audioLevel
        } else if speechSynth.isSpeaking {
            return speechSynth.audioWaveformLevel
        }
        return 0.1
    }

    private var indicatorColor: Color {
        if speechService.isListening {
            return .red
        } else if speechSynth.isSpeaking {
            return LumiTheme.chatGptGreen
        }
        return .blue
    }

    private var statusHeading: String {
        if speechService.isListening {
            return "LISTENING"
        } else if speechSynth.isSpeaking {
            return "LUMI SPEAKING"
        }
        return "VOICE ACTIVE"
    }

    private var activeTranscriptSnippet: String {
        if speechService.isListening {
            return speechService.interimTranscript.isEmpty ? "Listening to your voice..." : speechService.interimTranscript
        } else if speechSynth.isSpeaking {
            let words = speechSynth.activeSpokenWords
            if speechSynth.currentWordIndex >= 0 && speechSynth.currentWordIndex < words.count {
                let start = max(0, speechSynth.currentWordIndex - 3)
                let end = min(words.count, speechSynth.currentWordIndex + 4)
                return words[start..<end].joined(separator: " ")
            }
            return "Speaking response..."
        }
        return "Tap to talk with LUMI"
    }

    private func toggleMicOrInterrupt() {
        if speechSynth.isSpeaking {
            speechSynth.stopSpeaking()
        }
        if speechService.isListening {
            speechService.stopListening()
        } else {
            speechService.startListening()
        }
    }

    private func endSession() {
        speechService.stopListening()
        speechSynth.stopSpeaking()
        withAnimation(LumiTheme.quickSpring) {
            isVoiceSessionActive = false
        }
    }
}
