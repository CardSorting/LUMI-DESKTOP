/**
 * deterministic-audio-codec.ts
 *
 * In-memory zero-GC RIFF WAV binary encoder/decoder, mathematical RMS energy VAD engine,
 * and linear audio resampler/normalizer.
 */
import type { AudioSampleRate, SpeechSynthesisResult, VadDecision } from "../../../core/contracts/voice.contracts.js";
export declare class DeterministicAudioCodec {
    /**
     * Encodes raw 16-bit linear PCM byte buffer into a canonical 44-byte RIFF WAV container.
     */
    encodeWav(pcmData: Uint8Array, sampleRate?: AudioSampleRate, numChannels?: number): Uint8Array;
    /**
     * Decodes a canonical RIFF WAV container into raw PCM bytes and metadata.
     */
    decodeWav(wavData: Uint8Array): {
        pcmData: Uint8Array;
        sampleRate: number;
        numChannels: number;
        bitsPerSample: number;
    };
    /**
     * Computes Root-Mean-Square (RMS) signal energy and Voice Activity Detection (VAD) decision.
     */
    detectVoiceActivity(pcmData: Uint8Array, thresholdDb?: number, timestamp?: number): VadDecision;
    /**
     * Resamples 16-bit mono linear PCM from sourceRate to targetRate using linear interpolation.
     */
    resamplePcm(pcmData: Uint8Array, sourceRate: number, targetRate: number): Uint8Array;
    /**
     * Generates a deterministic synthesized 16-bit PCM sine wave tone for verification and simulation.
     */
    generateSineTone(frequencyHz: number, durationSeconds: number, sampleRate?: AudioSampleRate, amplitude?: number): SpeechSynthesisResult;
    private writeString;
    private readString;
}
