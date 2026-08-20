import SwiftUI
import AppKit

/// Immersive, world-class Live Voice & Karaoke Room (ChatGPT macOS & Gemini Live style)
/// featuring fluid Harmonic Sound Orbs, instant zero-latency barge-in, voice speed controls, and turn history.
public struct LiveVoiceKaraokeRoomView: View {
    @ObservedObject private var speechService = SpeechToTextService.shared
    @ObservedObject private var speechSynth = GoogleAudioSpeechService.shared

    @Environment(\.colorScheme) private var colorScheme
    @State private var isProcessing: Bool = false
    @State private var userTranscript: String = ""
    @State private var agentReply: String = ""
    @State private var turnHistory: [(id: UUID, speaker: String, text: String, timestamp: Date)] = []

    // Ergonomic Voice Settings
    @AppStorage("lumi_voice_speed") private var voiceSpeed: Double = 1.0
    @AppStorage("lumi_voice_hands_free") private var isHandsFreeMode: Bool = true
    @AppStorage("lumi_voice_lang") private var voiceLang: String = "en-US"
    @State private var showHistoryDrawer: Bool = false

    public init() {}

    public var body: some View {
        VStack(spacing: 0) {
            // Top Ergonomics Navigation Bar
            topControlsBar

            Divider().opacity(0.3)

            // Main Interactive Area
            HStack(spacing: 0) {
                // Central Voice & Karaoke Stage
                VStack(spacing: 16) {
                    // Status Pill
                    statusHeaderPill
                        .padding(.top, 14)

                    Spacer()

                    // Real-Time Karaoke Typography Display
                    karaokeDisplayArea

                    Spacer()

                    // Central Harmonic Particle & Soundwave Mesh Orb
                    HarmonicSoundOrbView(state: currentOrbState) {
                        handleOrbTap()
                    }
                    .frame(height: 190)

                    // Bottom Ergonomic Instructions & Shortcuts
                    bottomActionToolbar
                        .padding(.bottom, 12)
                }
                .frame(maxWidth: .infinity)

                // Optional Slide-Out Turn History Drawer
                if showHistoryDrawer {
                    Divider().opacity(0.3)
                    historyDrawerView
                        .frame(width: 260)
                        .transition(.move(edge: .trailing))
                }
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(
            VisualEffectBlur(material: .fullScreenUI, blendingMode: .behindWindow, state: .active)
                .overlay(
                    colorScheme == .dark
                        ? Color(red: 0.08, green: 0.08, blue: 0.10).opacity(0.85)
                        : Color.white.opacity(0.85)
                )
        )
        .onDisappear {
            speechService.stopListening()
            speechSynth.stopSpeaking()
        }
    }

    // MARK: - Top Controls Bar
    private var topControlsBar: some View {
        HStack(spacing: 10) {
            HStack(spacing: 6) {
                Image(systemName: "waveform.circle.fill")
                    .font(.system(size: 14, weight: .bold))
                    .foregroundColor(LumiTheme.chatGptGreen)
                Text("Live Voice Room")
                    .font(.system(size: 13.5, weight: .bold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
            }

            Spacer()

            // Hands-Free VAD vs Push to Talk Toggle
            Button(action: { isHandsFreeMode.toggle() }) {
                HStack(spacing: 4) {
                    Image(systemName: isHandsFreeMode ? "hands.sparkles.fill" : "hand.tap.fill")
                        .font(.system(size: 10))
                    Text(isHandsFreeMode ? "Hands-Free VAD" : "Push to Talk")
                        .font(.system(size: 10.5, weight: .medium))
                }
                .padding(.horizontal, 7)
                .padding(.vertical, 3.5)
                .background(Capsule().fill(isHandsFreeMode ? LumiTheme.chatGptGreen.opacity(0.15) : (colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))))
                .foregroundColor(isHandsFreeMode ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
            }
            .buttonStyle(.plain)
            .help("Toggle between automatic silence detection and push-to-talk")

            // Speech Rate / Speed Menu
            Menu {
                Button("0.8x (Slow & Clear)") { voiceSpeed = 0.8 }
                Button("1.0x (Natural Default)") { voiceSpeed = 1.0 }
                Button("1.25x (Brisk)") { voiceSpeed = 1.25 }
                Button("1.5x (Fast Narration)") { voiceSpeed = 1.5 }
            } label: {
                HStack(spacing: 3) {
                    Image(systemName: "speedometer")
                        .font(.system(size: 10))
                    Text("\(String(format: "%.2f", voiceSpeed))x")
                        .font(.system(size: 10.5, weight: .medium))
                }
                .padding(.horizontal, 7)
                .padding(.vertical, 3.5)
                .background(Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }
            .menuStyle(.borderlessButton)
            .fixedSize()

            // Language Selector Menu
            Menu {
                Button("English (US)") { voiceLang = "en-US" }
                Button("English (UK)") { voiceLang = "en-GB" }
                Button("Spanish (ES)") { voiceLang = "es-ES" }
                Button("French (FR)") { voiceLang = "fr-FR" }
                Button("German (DE)") { voiceLang = "de-DE" }
                Button("Japanese (JP)") { voiceLang = "ja-JP" }
                Button("Chinese (CN)") { voiceLang = "zh-CN" }
            } label: {
                HStack(spacing: 3) {
                    Image(systemName: "globe")
                        .font(.system(size: 10))
                    Text(voiceLang.components(separatedBy: "-").first?.uppercased() ?? "EN")
                        .font(.system(size: 10.5, weight: .bold))
                }
                .padding(.horizontal, 7)
                .padding(.vertical, 3.5)
                .background(Capsule().fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }
            .menuStyle(.borderlessButton)
            .fixedSize()

            // History Drawer Toggle
            Button(action: { withAnimation(LumiTheme.quickSpring) { showHistoryDrawer.toggle() } }) {
                Image(systemName: showHistoryDrawer ? "sidebar.trailing" : "clock.arrow.circlepath")
                    .font(.system(size: 12))
                    .foregroundColor(showHistoryDrawer ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                    .padding(5)
            }
            .buttonStyle(.plain)
            .help("Toggle conversation turn history")
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 10)
        .background(.ultraThinMaterial)
    }

    // MARK: - Status Header Pill
    private var statusHeaderPill: some View {
        HStack(spacing: 6) {
            Circle()
                .fill(currentOrbStateColor)
                .frame(width: 6, height: 6)
                .scaleEffect(speechService.isListening || speechSynth.isSpeaking ? 1.3 : 1.0)
                .animation(.easeInOut(duration: 0.6).repeatForever(autoreverses: true), value: speechService.isListening || speechSynth.isSpeaking)

            Text(currentOrbState.statusTitle)
                .font(.system(size: 11.5, weight: .semibold, design: .rounded))
                .foregroundColor(currentOrbStateColor)
        }
        .padding(.horizontal, 12)
        .padding(.vertical, 4.5)
        .appleGlassPill(accentColor: currentOrbStateColor)
    }

    // MARK: - Karaoke Display Area
    private var karaokeDisplayArea: some View {
        ScrollViewReader { proxy in
            ScrollView(.vertical, showsIndicators: false) {
                VStack(spacing: 14) {
                    if speechService.isListening {
                        // User Speaking Karaoke
                        userKaraokeView
                            .id("user-karaoke")
                    } else if isProcessing {
                        // Processing Thinking Indicator
                        thinkingAnimationView
                    } else if speechSynth.isSpeaking || !agentReply.isEmpty {
                        // Agent Speaking Synchronized Karaoke
                        agentKaraokeView
                            .id("agent-karaoke")
                    } else {
                        // Ambient Idle Guide
                        idlePromptView
                    }
                }
                .padding(.horizontal, 28)
                .frame(maxWidth: 520)
            }
            .frame(maxHeight: 220)
            .onChange(of: speechSynth.currentWordIndex) {
                withAnimation {
                    proxy.scrollTo("agent-karaoke", anchor: .bottom)
                }
            }
        }
    }

    // MARK: - User Karaoke View
    private var userKaraokeView: some View {
        let words = speechService.interimTranscript.components(separatedBy: .whitespacesAndNewlines).filter { !$0.isEmpty }

        return VStack(spacing: 8) {
            Text("YOU")
                .font(.system(size: 10, weight: .bold, design: .monospaced))
                .foregroundColor(Color.red.opacity(0.8))

            if words.isEmpty {
                Text("Listening... Speak freely...")
                    .font(.system(size: 19, weight: .semibold, design: .rounded))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            } else {
                FlowKaraokeWordsView(
                    words: words,
                    activeIndex: words.count - 1,
                    highlightColor: Color.red
                )
            }
        }
    }

    // MARK: - Agent Karaoke View
    private var agentKaraokeView: some View {
        let words = speechSynth.activeSpokenWords.isEmpty
            ? agentReply.components(separatedBy: .whitespacesAndNewlines).filter { !$0.isEmpty }
            : speechSynth.activeSpokenWords

        return VStack(spacing: 8) {
            Text("LUMI")
                .font(.system(size: 10, weight: .bold, design: .monospaced))
                .foregroundColor(LumiTheme.chatGptGreen)

            FlowKaraokeWordsView(
                words: words,
                activeIndex: speechSynth.currentWordIndex >= 0 ? speechSynth.currentWordIndex : words.count - 1,
                highlightColor: LumiTheme.chatGptGreen
            )
        }
    }

    // MARK: - Thinking Animation View
    private var thinkingAnimationView: some View {
        VStack(spacing: 12) {
            HStack(spacing: 5) {
                ForEach(0..<3) { i in
                    Circle()
                        .fill(Color.blue)
                        .frame(width: 9, height: 9)
                        .scaleEffect(isProcessing ? 1.3 : 0.7)
                        .animation(.easeInOut(duration: 0.5).repeatForever().delay(Double(i) * 0.15), value: isProcessing)
                }
            }
            Text("Synthesizing response...")
                .font(.system(size: 14, weight: .medium, design: .rounded))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
        }
    }

    // MARK: - Idle Prompt View
    private var idlePromptView: some View {
        VStack(spacing: 8) {
            Text("Tap the orb to start speaking")
                .font(.system(size: 18, weight: .bold, design: .rounded))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Text("Zero latency speech recognition and natural Google Web Audio voice replies.")
                .font(.system(size: 12))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                .multilineTextAlignment(.center)
        }
    }

    // MARK: - Bottom Action Toolbar
    private var bottomActionToolbar: some View {
        HStack(spacing: 16) {
            if speechSynth.isSpeaking {
                Button(action: { speechSynth.stopSpeaking() }) {
                    HStack(spacing: 4) {
                        Image(systemName: "stop.fill")
                        Text("Interrupt / Stop")
                    }
                    .font(.system(size: 11, weight: .semibold))
                    .foregroundColor(.white)
                    .padding(.horizontal, 12)
                    .padding(.vertical, 5)
                    .background(Capsule().fill(Color.red))
                }
                .buttonStyle(.plain)
            } else {
                Text(speechService.isListening ? "Tap orb or pause to send" : "Press Space or tap orb to speak")
                    .font(.system(size: 11, weight: .medium))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            }
        }
    }

    // MARK: - Slide-Out History Drawer
    private var historyDrawerView: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack {
                Text("TURN HISTORY")
                    .font(.system(size: 10, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                Spacer()

                Button("Clear") {
                    turnHistory.removeAll()
                }
                .font(.system(size: 10))
                .foregroundColor(.red)
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 12)
            .padding(.top, 12)

            ScrollView {
                LazyVStack(alignment: .leading, spacing: 8) {
                    if turnHistory.isEmpty {
                        Text("No voice turns yet.")
                            .font(.system(size: 11))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                            .padding(12)
                    } else {
                        ForEach(turnHistory, id: \.id) { item in
                            VStack(alignment: .leading, spacing: 3) {
                                HStack {
                                    Text(item.speaker)
                                        .font(.system(size: 10, weight: .bold))
                                        .foregroundColor(item.speaker == "You" ? .red : LumiTheme.chatGptGreen)
                                    Spacer()
                                    Button(action: {
                                        NSPasteboard.general.clearContents()
                                        NSPasteboard.general.setString(item.text, forType: .string)
                                    }) {
                                        Image(systemName: "doc.on.doc")
                                            .font(.system(size: 9))
                                    }
                                    .buttonStyle(.plain)
                                }
                                Text(item.text)
                                    .font(.system(size: 11))
                                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                                    .lineLimit(3)
                            }
                            .padding(8)
                            .background(
                                RoundedRectangle(cornerRadius: 6)
                                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
                            )
                        }
                    }
                }
                .padding(.horizontal, 12)
            }
        }
        .background(colorScheme == .dark ? Color.white.opacity(0.02) : Color.black.opacity(0.015))
    }

    // MARK: - State Computed Helpers

    private var currentOrbState: VoiceOrbState {
        if speechService.isListening {
            return .listening(audioLevel: speechService.audioLevel)
        } else if isProcessing {
            return .thinking
        } else if speechSynth.isSpeaking {
            return .speaking(waveformLevel: speechSynth.audioWaveformLevel)
        } else {
            return .idle
        }
    }

    private var currentOrbStateColor: Color {
        switch currentOrbState {
        case .idle: return Color.gray
        case .listening: return Color.red
        case .thinking: return Color.blue
        case .speaking: return LumiTheme.chatGptGreen
        }
    }

    // MARK: - Actions & Zero-Latency Barge-In

    private func handleOrbTap() {
        // Zero-Latency Barge-In: If LUMI is speaking, immediate audio cutoff
        if speechSynth.isSpeaking {
            speechSynth.stopSpeaking()
        }

        if speechService.isListening {
            speechService.stopListening()
            let prompt = speechService.interimTranscript.trimmingCharacters(in: .whitespacesAndNewlines)
            if !prompt.isEmpty {
                dispatchVoiceTurn(prompt: prompt)
            }
        } else {
            speechService.requestPermissions { granted in
                if granted {
                    self.speechService.startListening { transcript, isFinal in
                        // Instant Barge-In while user speaks
                        if self.speechSynth.isSpeaking {
                            self.speechSynth.stopSpeaking()
                        }

                        if isFinal && self.isHandsFreeMode {
                            let prompt = transcript.trimmingCharacters(in: .whitespacesAndNewlines)
                            if !prompt.isEmpty {
                                self.dispatchVoiceTurn(prompt: prompt)
                            }
                        }
                    }
                }
            }
        }
    }

    private func dispatchVoiceTurn(prompt: String) {
        userTranscript = prompt
        isProcessing = true
        agentReply = ""

        turnHistory.append((id: UUID(), speaker: "You", text: prompt, timestamp: Date()))

        Task {
            let runner = LumiProcessRunner.shared
            let engineLocation = runner.resolveEngineLocation()
            var args = engineLocation.entrypointArguments
            args.append(prompt)

            do {
                let output = try await runner.runLumiCommand(
                    workingDirectory: engineLocation.workingDirectory,
                    arguments: args
                )

                let cleaned = speechSynth.sanitizeTextForSpeech(output.stdout)
                let replyText = cleaned.isEmpty ? "I have processed your request." : cleaned

                await MainActor.run {
                    self.isProcessing = false
                    self.agentReply = replyText
                    self.turnHistory.append((id: UUID(), speaker: "LUMI", text: replyText, timestamp: Date()))
                    self.speechSynth.speak(text: replyText)
                }
            } catch {
                await MainActor.run {
                    self.isProcessing = false
                    let fallbackText = "I encountered an error: \(error.localizedDescription)"
                    self.agentReply = fallbackText
                    self.speechSynth.speak(text: fallbackText)
                }
            }
        }
    }
}

/// Kinetic, word-by-word illuminated karaoke typography component.
public struct FlowKaraokeWordsView: View {
    let words: [String]
    let activeIndex: Int
    let highlightColor: Color

    @Environment(\.colorScheme) private var colorScheme

    public init(words: [String], activeIndex: Int, highlightColor: Color) {
        self.words = words
        self.activeIndex = activeIndex
        self.highlightColor = highlightColor
    }

    public var body: some View {
        VStack(spacing: 8) {
            // Flowing multi-line word representation
            Text(formattedAttributedText)
                .font(.system(size: 20, weight: .semibold, design: .rounded))
                .lineSpacing(6)
                .multilineTextAlignment(.center)
                .animation(.easeInOut(duration: 0.12), value: activeIndex)
        }
    }

    private var formattedAttributedText: AttributedString {
        var result = AttributedString("")

        for (index, word) in words.enumerated() {
            var wordAttr = AttributedString(word + " ")

            if index == activeIndex {
                // Active spoken word: illuminated glow with full weight
                wordAttr.foregroundColor = highlightColor
                wordAttr.font = .system(size: 21, weight: .bold, design: .rounded)
                wordAttr.underlineStyle = .single
            } else if index < activeIndex {
                // Past words: clear read text
                wordAttr.foregroundColor = colorScheme == .dark ? Color.white.opacity(0.85) : Color.black.opacity(0.85)
                wordAttr.font = .system(size: 19.5, weight: .medium, design: .rounded)
            } else {
                // Upcoming words: subtle ghost preview
                wordAttr.foregroundColor = colorScheme == .dark ? Color.white.opacity(0.3) : Color.black.opacity(0.3)
                wordAttr.font = .system(size: 19.5, weight: .regular, design: .rounded)
            }

            result.append(wordAttr)
        }

        return result
    }
}

