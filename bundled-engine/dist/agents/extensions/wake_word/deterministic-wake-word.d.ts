/**
 * deterministic-wake-word.ts
 *
 * Pure TypeScript Streaming 16kHz Audio Ring Buffer, Acoustic Feature Extraction
 * and Multi-Engine Wake-Word Detection Engine (Phase 121 / ADR-097 / Target #54).
 */
import type { WakeWordConfig, WakeWordEngineProvider, WakeWordFrameResult, WakeWordState } from "../../../core/contracts/wake-word.contracts.js";
export declare class DeterministicWakeWord {
    private consecutiveHits;
    private lastFireTimestamp;
    private silentFramesStreak;
    /**
     * Computes Root Mean Square (RMS) energy of 16-bit PCM audio samples.
     */
    computeRmsEnergy(samples: Int16Array): number;
    /**
     * Computes peak absolute amplitude of PCM samples (0 to 32767).
     */
    computePeakAmplitude(samples: Int16Array): number;
    /**
     * Converts a Uint8Array byte buffer to an Int16Array of PCM samples.
     */
    convertBytesToInt16(bytes: Uint8Array): Int16Array;
    /**
     * Fast single-pass acoustic feature extraction: RMS, peak amplitude, and zero-crossing rate.
     */
    extractFeatures(samples: Int16Array): {
        rms: number;
        peak: number;
        zcr: number;
    };
    /**
     * Evaluates acoustic frame score for the given target phrase.
     */
    scoreAcousticFrame(samples: Int16Array, phrase: string, provider: WakeWordEngineProvider, sensitivity: number): number;
    private scoreFeatures;
    /**
     * Processes a single streaming PCM frame and updates detection state.
     */
    feedPcmFrame(input: Int16Array | Uint8Array, config: WakeWordConfig, currentState: WakeWordState): WakeWordFrameResult;
    reset(): void;
    getSilentFramesStreak(): number;
}
