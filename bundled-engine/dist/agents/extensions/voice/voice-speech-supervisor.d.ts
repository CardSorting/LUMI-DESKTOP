/**
 * voice-speech-supervisor.ts
 *
 * Master Real-Time Voice & Speech Supervisor.
 * Coordinates speech-to-text (STT) transcription, text-to-speech (TTS) synthesis,
 * Voice Activity Detection (VAD), push-to-talk audio buffering, and multi-provider voice routing.
 */
import type { AudioFormat, AudioSampleRate, SpeechSynthesisResult, TranscriptionResult, VadDecision, VoiceProfile, VoiceSessionState } from "../../../core/contracts/voice.contracts.js";
import { DeterministicAudioCodec } from "../../../tooling/extensions/voice/deterministic-audio-codec.js";
import { BroccoliVoiceSubstrate } from "../../../sessions/extensions/voice/broccoli-voice-substrate.js";
export interface SynthesizeOptions {
    profileId?: string;
    format?: AudioFormat;
    sampleRate?: AudioSampleRate;
    pitch?: number;
    rate?: number;
}
export interface TranscribeOptions {
    language?: string;
    provider?: string;
    sampleRate?: number;
}
export declare class VoiceSpeechSupervisor {
    private readonly codec;
    private readonly substrate;
    constructor(codec?: DeterministicAudioCodec, substrate?: BroccoliVoiceSubstrate);
    getCodec(): DeterministicAudioCodec;
    getSubstrate(): BroccoliVoiceSubstrate;
    /**
     * Synthesizes spoken audio from text using the selected voice profile.
     */
    synthesizeSpeech(text: string, options?: SynthesizeOptions): Promise<SpeechSynthesisResult>;
    /**
     * Transcribes raw audio or WAV file into text.
     */
    transcribeAudio(audioSource: Uint8Array | string, options?: TranscribeOptions, cwd?: string): Promise<TranscriptionResult>;
    /**
     * Pushes incoming live audio chunk to session ring buffer.
     */
    pushAudioChunk(sessionId: string, data: Uint8Array, isFinal?: boolean): void;
    /**
     * Stops recording and performs speech transcription on accumulated buffer.
     */
    stopRecordingAndTranscribe(sessionId: string, options?: TranscribeOptions): Promise<TranscriptionResult>;
    /**
     * Detects voice activity in a PCM buffer.
     */
    detectVad(pcmData: Uint8Array, thresholdDb?: number): VadDecision;
    /**
     * Retrieves all available voice profiles.
     */
    listProfiles(): readonly VoiceProfile[];
    /**
     * Retrieves voice session state.
     */
    getSessionStatus(sessionId: string): VoiceSessionState;
}
