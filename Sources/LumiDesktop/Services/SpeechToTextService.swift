import Foundation
import AVFoundation
import Speech
import SwiftUI
import AppKit

/// High-performance native Voice-to-Text Speech Recognition service with real-time streaming,
/// Web Audio synthesized sound chimes, and automatic silence detection.
public final class SpeechToTextService: NSObject, ObservableObject, SFSpeechRecognizerDelegate {
    public static let shared = SpeechToTextService()

    // MARK: - Published State
    @Published public var isListening: Bool = false
    @Published public var interimTranscript: String = ""
    @Published public var audioLevel: Float = 0.0
    @Published public var isPermissionBlocked: Bool = false
    @Published public var errorMessage: String? = nil
    @Published public var isSupported: Bool = true

    // MARK: - Internal Audio & Speech Components
    private var speechRecognizer: SFSpeechRecognizer?
    private var recognitionRequest: SFSpeechAudioBufferRecognitionRequest?
    private var recognitionTask: SFSpeechRecognitionTask?
    private let audioEngine = AVAudioEngine()

    private var silenceTimer: Timer?
    private var onTranscriptCallback: ((String, Bool) -> Void)?

    private var chimeEngine: AVAudioEngine?
    private var chimePlayerNode: AVAudioPlayerNode?

    private override init() {
        super.init()
        let locale = Locale.current
        self.speechRecognizer = SFSpeechRecognizer(locale: locale) ?? SFSpeechRecognizer(locale: Locale(identifier: "en-US"))
        self.speechRecognizer?.delegate = self
        setupChimeAudio()
    }

    // MARK: - Permissions

    public func requestPermissions(completion: @escaping (Bool) -> Void) {
        SFSpeechRecognizer.requestAuthorization { authStatus in
            DispatchQueue.main.async {
                switch authStatus {
                case .authorized:
                    AVCaptureDevice.requestAccess(for: .audio) { granted in
                        DispatchQueue.main.async {
                            self.isPermissionBlocked = !granted
                            if !granted {
                                self.errorMessage = "Microphone access was denied in System Settings."
                            } else {
                                self.errorMessage = nil
                            }
                            completion(granted)
                        }
                    }
                case .denied, .restricted:
                    self.isPermissionBlocked = true
                    self.errorMessage = "Speech Recognition permission is disabled in macOS Privacy & Security settings."
                    completion(false)
                case .notDetermined:
                    self.isPermissionBlocked = false
                    completion(false)
                @unknown default:
                    self.isPermissionBlocked = true
                    completion(false)
                }
            }
        }
    }

    // MARK: - Start / Stop Listening

    public func toggleListening(onTranscript: ((String, Bool) -> Void)? = nil) {
        if isListening {
            stopListening()
        } else {
            startListening(onTranscript: onTranscript)
        }
    }

    public func startListening(
        language: String? = nil,
        onTranscript: ((String, Bool) -> Void)? = nil
    ) {
        if isListening {
            stopListening()
        }

        self.onTranscriptCallback = onTranscript

        let langCode = language ?? UserDefaults.standard.string(forKey: "lumi_voice_lang") ?? Locale.current.identifier
        self.speechRecognizer = SFSpeechRecognizer(locale: Locale(identifier: langCode)) ?? SFSpeechRecognizer(locale: Locale(identifier: "en-US"))

        guard let recognizer = self.speechRecognizer, recognizer.isAvailable else {
            self.errorMessage = "Speech recognition service is currently unavailable for \(langCode)."
            self.isSupported = false
            return
        }

        // Cancel previous task if running
        recognitionTask?.cancel()
        recognitionTask = nil

        if audioEngine.isRunning {
            audioEngine.stop()
            audioEngine.inputNode.removeTap(onBus: 0)
        }

        recognitionRequest = SFSpeechAudioBufferRecognitionRequest()
        guard let request = recognitionRequest else {
            self.errorMessage = "Unable to create speech recognition buffer request."
            return
        }

        request.shouldReportPartialResults = true
        request.addsPunctuation = true

        let inputNode = audioEngine.inputNode
        let recordingFormat = inputNode.outputFormat(forBus: 0)

        inputNode.removeTap(onBus: 0)
        inputNode.installTap(onBus: 0, bufferSize: 1024, format: recordingFormat) { [weak self] (buffer: AVAudioPCMBuffer, _: AVAudioTime) in
            self?.recognitionRequest?.append(buffer)

            // Compute audio level for animated visualizer
            guard let channelData = buffer.floatChannelData?[0] else { return }
            let channelDataValue = Array(UnsafeBufferPointer(start: channelData, count: Int(buffer.frameLength)))
            var sum: Float = 0
            for val in channelDataValue {
                sum += val * val
            }
            let rms = sqrt(sum / Float(buffer.frameLength))
            let level = min(max(rms * 12.0, 0.05), 1.0)

            DispatchQueue.main.async {
                self?.audioLevel = level
            }
        }

        audioEngine.prepare()
        do {
            try audioEngine.start()
        } catch {
            self.errorMessage = "Audio engine failed to start: \(error.localizedDescription)"
            self.isListening = false
            return
        }

        recognitionTask = recognizer.recognitionTask(with: request) { [weak self] result, error in
            guard let self = self else { return }

            if let result = result {
                let transcription = result.bestTranscription.formattedString
                let isFinal = result.isFinal

                DispatchQueue.main.async {
                    self.interimTranscript = transcription
                    self.onTranscriptCallback?(transcription, isFinal)
                    self.resetSilenceTimer()

                    if isFinal {
                        self.stopListening()
                    }
                }
            }

            if let error = error {
                DispatchQueue.main.async {
                    let nsError = error as NSError
                    if nsError.code != 216 && nsError.code != 209 { // 216 = canceled, 209 = normal finish
                        self.errorMessage = error.localizedDescription
                    }
                    self.stopListening()
                }
            }
        }

        DispatchQueue.main.async {
            self.isListening = true
            self.errorMessage = nil
            self.interimTranscript = ""
            self.playDictationStartSound()
            self.resetSilenceTimer()
        }
    }

    public func stopListening() {
        silenceTimer?.invalidate()
        silenceTimer = nil

        if isListening {
            playDictationStopSound()
        }

        if audioEngine.isRunning {
            audioEngine.stop()
            audioEngine.inputNode.removeTap(onBus: 0)
        }

        recognitionRequest?.endAudio()
        recognitionRequest = nil

        recognitionTask?.cancel()
        recognitionTask = nil

        DispatchQueue.main.async {
            self.isListening = false
            self.audioLevel = 0.0
            self.interimTranscript = ""
        }
    }

    private func resetSilenceTimer() {
        silenceTimer?.invalidate()
        let timeoutSec = (UserDefaults.standard.object(forKey: "lumi_voice_silence_ms") as? Double ?? 3000.0) / 1000.0
        guard timeoutSec > 0 else { return }

        silenceTimer = Timer.scheduledTimer(withTimeInterval: timeoutSec, repeats: false) { [weak self] _ in
            guard let self = self, self.isListening else { return }
            self.stopListening()
        }
    }

    // MARK: - Web Audio Synthesized Chimes

    private func setupChimeAudio() {
        let engine = AVAudioEngine()
        let player = AVAudioPlayerNode()
        engine.attach(player)

        let format = AVAudioFormat(standardFormatWithSampleRate: 44100, channels: 2)!
        engine.connect(player, to: engine.mainMixerNode, format: format)

        do {
            try engine.start()
            self.chimeEngine = engine
            self.chimePlayerNode = player
        } catch {
            print("⚠️ Chime engine setup warning: \(error)")
        }
    }

    /// Plays a gentle high-pitched chime (D5 587Hz -> A5 880Hz) when dictation begins.
    public func playDictationStartSound() {
        guard UserDefaults.standard.object(forKey: "lumi_voice_sound_enabled") as? Bool ?? true else { return }
        synthesizeChime(startFreq: 587.33, endFreq: 880.0, duration: 0.18, volume: 0.12)
    }

    /// Plays a soft completion chime (E5 659Hz -> A4 440Hz) when dictation finishes.
    public func playDictationStopSound() {
        guard UserDefaults.standard.object(forKey: "lumi_voice_sound_enabled") as? Bool ?? true else { return }
        synthesizeChime(startFreq: 659.25, endFreq: 440.0, duration: 0.20, volume: 0.10)
    }

    private func synthesizeChime(startFreq: Double, endFreq: Double, duration: Double, volume: Float) {
        DispatchQueue.global(qos: .userInteractive).async {
            let sampleRate: Double = 44100.0
            let frameCount = AVAudioFrameCount(sampleRate * duration)
            guard let format = AVAudioFormat(standardFormatWithSampleRate: sampleRate, channels: 2),
                  let buffer = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: frameCount) else { return }

            buffer.frameLength = frameCount
            guard let channels = buffer.floatChannelData else { return }

            for i in 0..<Int(frameCount) {
                let t = Double(i) / sampleRate
                let progress = t / duration
                let freq = startFreq * pow(endFreq / startFreq, progress)
                let envelope = sin(progress * .pi) * Double(volume)
                let sample = Float(sin(2.0 * .pi * freq * t) * envelope)

                channels[0][i] = sample
                channels[1][i] = sample
            }

            DispatchQueue.main.async {
                if let player = self.chimePlayerNode, let engine = self.chimeEngine {
                    if !engine.isRunning { try? engine.start() }
                    player.play()
                    player.scheduleBuffer(buffer, at: nil, options: .interrupts, completionHandler: nil)
                } else {
                    // System beep fallback
                    NSSound.beep()
                }
            }
        }
    }
}
