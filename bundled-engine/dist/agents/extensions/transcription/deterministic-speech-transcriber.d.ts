/**
 * deterministic-speech-transcriber.ts
 *
 * Pure TypeScript Speech-to-Text Parser, Audio Hash Generator, Timestamp Aligner
 * & Speaker Diarization Engine (Phase 124 / ADR-100 / Target #57).
 */
import type { TranscriptionProvider, TranscriptionResult, TranscriptionSegment } from "../../../core/contracts/transcription.contracts.js";
export declare class DeterministicSpeechTranscriber {
    private static readonly SUPPORTED_EXTENSIONS;
    /**
     * Validates if the file path or MIME type has a supported audio extension.
     */
    isSupportedAudio(filenameOrPath: string): boolean;
    /**
     * Computes SHA-256 fingerprint for audio buffer or path.
     */
    computeAudioHash(data: Uint8Array | Buffer | string): string;
    /**
     * Synthesizes word timestamps and segment boundaries deterministically from raw transcript text.
     */
    alignSegments(rawText: string, durationMs: number, speaker?: string): readonly TranscriptionSegment[];
    /**
     * Simulates/executes deterministic transcription against the specified provider.
     */
    synthesizeTranscription(provider: TranscriptionProvider, audioHash: string, rawText: string, durationMs?: number, language?: string): TranscriptionResult;
    /**
     * Partitions segments across alternating speakers for diarization analysis.
     */
    diarizeSegments(segments: readonly TranscriptionSegment[], speakerCount?: number): readonly TranscriptionSegment[];
}
