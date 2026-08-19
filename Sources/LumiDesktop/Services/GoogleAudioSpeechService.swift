import Foundation
import AVFoundation
import SwiftUI
import AppKit

/// Curated Google Web Voice models and profiles.
public struct GoogleVoiceModel: Identifiable, Hashable, Sendable {
    public let id: String
    public let name: String
    public let languageCode: String
    public let description: String
    public let isNeural: Bool

    public static let allVoices: [GoogleVoiceModel] = [
        GoogleVoiceModel(id: "google-web-en", name: "Google Web Voice (Fluid)", languageCode: "en-US", description: "Ultra-fast streaming conversational voice via Google Web Audio", isNeural: true),
        GoogleVoiceModel(id: "en-US-Journey-F", name: "Google Journey (Female)", languageCode: "en-US", description: "Expressive, warm frontier neural synthesis", isNeural: true),
        GoogleVoiceModel(id: "en-US-Journey-D", name: "Google Journey (Male)", languageCode: "en-US", description: "Clear, authoritative studio narration", isNeural: true),
        GoogleVoiceModel(id: "en-US-Neural2-C", name: "Google Neural2 (Female)", languageCode: "en-US", description: "High-clarity technical & developer voice", isNeural: true),
        GoogleVoiceModel(id: "en-US-Studio-O", name: "Google Studio (Female)", languageCode: "en-US", description: "Polished broadcast quality", isNeural: true),
        GoogleVoiceModel(id: "es-ES-Neural2-A", name: "Google Spanish (Neural)", languageCode: "es-ES", description: "Natural Iberian & Latin voice", isNeural: true),
        GoogleVoiceModel(id: "fr-FR-Neural2-A", name: "Google French (Neural)", languageCode: "fr-FR", description: "Fluent Parisian pronunciation", isNeural: true),
        GoogleVoiceModel(id: "ja-JP-Neural2-B", name: "Google Japanese (Neural)", languageCode: "ja-JP", description: "Natural Tokyo tone", isNeural: true)
    ]
}

/// Real-time speech synthesis engine utilizing Google Web Audio API streams and Apple AVFoundation fallback.
public final class GoogleAudioSpeechService: NSObject, ObservableObject, AVAudioPlayerDelegate {
    public static let shared = GoogleAudioSpeechService()

    // MARK: - Published State
    @Published public var isSpeaking: Bool = false
    @Published public var activeMessageId: String? = nil
    @Published public var audioWaveformLevel: Float = 0.0
    @Published public var currentTextChunk: String = ""
    @Published public var isBuffering: Bool = false
    @Published public var lastError: String? = nil

    // Karaoke Live Synchronization State
    @Published public var activeSpokenWords: [String] = []
    @Published public var currentWordIndex: Int = -1

    // MARK: - Playback Queues
    private var audioPlayer: AVAudioPlayer?
    private var nativeSpeechSynthesizer: AVSpeechSynthesizer?
    private var audioChunksQueue: [Data] = []
    private var currentChunkIndex: Int = 0
    private var waveformTimer: Timer?
    private var wordTimer: Timer?
    private var playbackTask: Task<Void, Never>?

    private override init() {
        super.init()
    }

    // MARK: - Core Speech Execution

    /// Synthesizes and speaks text using Google Web Audio with automatic chunking and fallback.
    public func speak(text: String, messageId: String? = nil) {
        stopSpeaking()

        let cleanText = sanitizeTextForSpeech(text)
        guard !cleanText.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else { return }

        let words = cleanText.components(separatedBy: .whitespacesAndNewlines).filter { !$0.isEmpty }
        self.activeSpokenWords = words
        self.currentWordIndex = 0

        self.activeMessageId = messageId
        self.isSpeaking = true
        self.isBuffering = true
        self.lastError = nil
        startWaveformAnimation()
        startKaraokeWordTimer()

        let lang = UserDefaults.standard.string(forKey: "lumi_voice_lang") ?? "en"
        let shortLang = lang.components(separatedBy: "-").first ?? "en"

        playbackTask = Task {
            do {
                let chunks = self.splitTextIntoSpeechChunks(cleanText, maxLen: 120)
                var downloadedAudio: [Data] = []

                for chunk in chunks {
                    if Task.isCancelled { return }
                    if let data = try await self.fetchGoogleWebAudioChunk(text: chunk, lang: shortLang) {
                        downloadedAudio.append(data)
                    }
                }

                guard !downloadedAudio.isEmpty else {
                    // Fallback to native synthesis
                    await MainActor.run {
                        self.fallbackNativeSpeech(text: cleanText, langCode: lang)
                    }
                    return
                }

                let finalAudio = downloadedAudio
                await MainActor.run {
                    self.isBuffering = false
                    self.audioChunksQueue = finalAudio
                    self.currentChunkIndex = 0
                    self.playNextAudioChunk()
                }
            } catch {
                await MainActor.run {
                    print("⚠️ Google Web Audio fetch error: \(error.localizedDescription). Falling back to system voice.")
                    self.fallbackNativeSpeech(text: cleanText, langCode: lang)
                }
            }
        }
    }

    /// Stops any active speech synthesis and resets playback queue.
    public func stopSpeaking() {
        playbackTask?.cancel()
        playbackTask = nil

        audioPlayer?.stop()
        audioPlayer = nil

        nativeSpeechSynthesizer?.stopSpeaking(at: .immediate)
        nativeSpeechSynthesizer = nil

        audioChunksQueue.removeAll()
        currentChunkIndex = 0

        stopWaveformAnimation()
        stopKaraokeWordTimer()

        DispatchQueue.main.async {
            self.isSpeaking = false
            self.activeMessageId = nil
            self.isBuffering = false
            self.audioWaveformLevel = 0.0
            self.currentWordIndex = -1
            self.activeSpokenWords.removeAll()
        }
    }

    /// Toggles speech for a specific message.
    public func toggleSpeech(for text: String, messageId: String?) {
        if isSpeaking && activeMessageId == messageId {
            stopSpeaking()
        } else {
            speak(text: text, messageId: messageId)
        }
    }

    /// Automatically reads assistant response aloud if "Talk Back" is enabled.
    public func speakAgentResponse(content: String, messageId: String?) {
        let isTalkBackOn = UserDefaults.standard.object(forKey: "lumi_talk_back_enabled") as? Bool ?? false
        guard isTalkBackOn else { return }
        speak(text: content, messageId: messageId)
    }

    // MARK: - Google Web Audio Streaming & Network

    private func fetchGoogleWebAudioChunk(text: String, lang: String) async throws -> Data? {
        guard let encodedText = text.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed) else { return nil }

        let endpoint = "https://translate.google.com/translate_tts?ie=UTF-8&tl=\(lang)&client=tw-ob&q=\(encodedText)"
        guard let url = URL(string: endpoint) else { return nil }

        var request = URLRequest(url: url)
        request.timeoutInterval = 6.0
        request.setValue("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36", forHTTPHeaderField: "User-Agent")
        request.setValue("audio/mpeg, audio/*; q=0.9", forHTTPHeaderField: "Accept")

        let (data, response) = try await URLSession.shared.data(for: request)
        if let http = response as? HTTPURLResponse, (200...299).contains(http.statusCode), data.count > 200 {
            return data
        }
        return nil
    }

    private func playNextAudioChunk() {
        guard currentChunkIndex < audioChunksQueue.count else {
            stopSpeaking()
            return
        }

        let chunkData = audioChunksQueue[currentChunkIndex]
        currentChunkIndex += 1

        do {
            let player = try AVAudioPlayer(data: chunkData)
            player.delegate = self
            player.prepareToPlay()
            player.play()
            self.audioPlayer = player
        } catch {
            print("⚠️ AVAudioPlayer playback error: \(error)")
            playNextAudioChunk()
        }
    }

    public func audioPlayerDidFinishPlaying(_ player: AVAudioPlayer, successfully flag: Bool) {
        DispatchQueue.main.async {
            self.playNextAudioChunk()
        }
    }

    // MARK: - Native Fallback Synthesizer

    private func fallbackNativeSpeech(text: String, langCode: String) {
        let synth = AVSpeechSynthesizer()
        self.nativeSpeechSynthesizer = synth
        self.isBuffering = false

        let utterance = AVSpeechUtterance(string: text)
        utterance.voice = AVSpeechSynthesisVoice(language: langCode) ?? AVSpeechSynthesisVoice(language: "en-US")
        utterance.rate = 0.52
        utterance.pitchMultiplier = 1.0

        synth.speak(utterance)
    }

    // MARK: - Text Cleaning & Chunking for Natural Speech

    public func sanitizeTextForSpeech(_ rawText: String) -> String {
        var text = rawText

        // 1. Remove reasoning thought blocks
        text = text.replacingOccurrences(of: "<thought>[\\s\\S]*?</thought>", with: "", options: .regularExpression)

        // 2. Remove code blocks
        text = text.replacingOccurrences(of: "```[a-zA-Z]*\\n[\\s\\S]*?```", with: "Code snippet omitted.", options: .regularExpression)
        text = text.replacingOccurrences(of: "`[^`]+`", with: "", options: .regularExpression)

        // 3. Remove URLs
        text = text.replacingOccurrences(of: "https?://\\S+", with: "", options: .regularExpression)

        // 4. Clean Markdown formatting
        text = text.replacingOccurrences(of: "^\\[(COMPLETED|FAILED|CANCELLED)[^\\]]*\\][^\n]*\n", with: "", options: .regularExpression)
        text = text.replacingOccurrences(of: "[#*`_~>|]", with: " ", options: .regularExpression)
        text = text.replacingOccurrences(of: "\\[([^\\]]+)\\]\\([^\\)]+\\)", with: "$1", options: .regularExpression)

        // 5. Normalize whitespace
        text = text.replacingOccurrences(of: "\\s+", with: " ", options: .regularExpression)
        return text.trimmingCharacters(in: .whitespacesAndNewlines)
    }

    private func splitTextIntoSpeechChunks(_ text: String, maxLen: Int) -> [String] {
        var chunks: [String] = []
        let sentences = text.components(separatedBy: CharacterSet(charactersIn: ".!?\n;"))

        var current = ""
        for s in sentences {
            let trimmed = s.trimmingCharacters(in: .whitespacesAndNewlines)
            guard !trimmed.isEmpty else { continue }

            if (current.count + trimmed.count) < maxLen {
                current += (current.isEmpty ? "" : ". ") + trimmed
            } else {
                if !current.isEmpty { chunks.append(current) }
                if trimmed.count > maxLen {
                    let words = trimmed.components(separatedBy: .whitespaces)
                    var subChunk = ""
                    for w in words {
                        if (subChunk.count + w.count) < maxLen {
                            subChunk += (subChunk.isEmpty ? "" : " ") + w
                        } else {
                            if !subChunk.isEmpty { chunks.append(subChunk) }
                            subChunk = w
                        }
                    }
                    if !subChunk.isEmpty { current = subChunk } else { current = "" }
                } else {
                    current = trimmed
                }
            }
        }
        if !current.isEmpty {
            chunks.append(current)
        }
        return chunks.isEmpty ? [text] : chunks
    }

    // MARK: - Waveform Metering Animation

    private func startWaveformAnimation() {
        waveformTimer?.invalidate()
        waveformTimer = Timer.scheduledTimer(withTimeInterval: 0.08, repeats: true) { [weak self] _ in
            guard let self = self, self.isSpeaking else { return }
            let randomLevel = Float.random(in: 0.25...0.95)
            DispatchQueue.main.async {
                self.audioWaveformLevel = randomLevel
            }
        }
    }

    private func stopWaveformAnimation() {
        waveformTimer?.invalidate()
        waveformTimer = nil
    }

    // MARK: - Karaoke Word Synchronization Timer

    private func startKaraokeWordTimer() {
        wordTimer?.invalidate()
        // Typical speech rate is ~220-250ms per word
        wordTimer = Timer.scheduledTimer(withTimeInterval: 0.26, repeats: true) { [weak self] _ in
            guard let self = self, self.isSpeaking else { return }
            DispatchQueue.main.async {
                if self.currentWordIndex < self.activeSpokenWords.count - 1 {
                    self.currentWordIndex += 1
                }
            }
        }
    }

    private func stopKaraokeWordTimer() {
        wordTimer?.invalidate()
        wordTimer = nil
    }
}
