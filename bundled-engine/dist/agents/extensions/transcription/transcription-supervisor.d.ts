/**
 * transcription-supervisor.ts
 *
 * Master supervisor coordinating multi-provider STT dispatch, fallback resolution,
 * audio fingerprint caching, and diarization segment aggregation (Phase 124 / ADR-100 / Target #57).
 */
import type { BroccoliTranscriptionSubstrate } from "../../../sessions/extensions/transcription/broccoli-transcription-substrate.js";
import type { DeterministicSpeechTranscriber } from "./deterministic-speech-transcriber.js";
import type { CachedTranscriptRecord, TranscriptionConfig, TranscriptionMetrics, TranscriptionProvider, TranscriptionResult, TranscriptionSegment } from "../../../core/contracts/transcription.contracts.js";
export declare class TranscriptionSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliTranscriptionSubstrate, engine: DeterministicSpeechTranscriber);
    configure(config: Partial<TranscriptionConfig>): void;
    getConfig(): TranscriptionConfig;
    /**
     * Transcribes audio buffer or path with cache-first lookup and multi-provider fallback.
     */
    transcribe(audioData: Uint8Array | Buffer | string, options?: {
        provider?: TranscriptionProvider;
        model?: string;
        language?: string;
        diarize?: boolean;
        mockTranscript?: string;
        durationMs?: number;
    }): Promise<TranscriptionResult>;
    /**
     * Performs speaker diarization over cached transcript segments.
     */
    diarize(audioData: Uint8Array | Buffer | string, speakerCount?: number): readonly TranscriptionSegment[];
    inspectCache(audioHash: string): CachedTranscriptRecord | undefined;
    getMetrics(): TranscriptionMetrics;
    clear(): void;
}
