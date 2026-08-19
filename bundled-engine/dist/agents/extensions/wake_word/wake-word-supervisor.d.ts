/**
 * wake-word-supervisor.ts
 *
 * Master supervisor coordinating streaming audio intake, detector state machine,
 * voice output pause/resume hooks, and in-memory substrate tracking
 * (Phase 121 / ADR-097 / Target #54).
 */
import type { BroccoliWakeWordSubstrate } from "../../../sessions/extensions/wake_word/broccoli-wake-word-substrate.js";
import type { DeterministicWakeWord } from "./deterministic-wake-word.js";
import type { WakeWordConfig, WakeWordFrameResult, WakeWordMetrics, WakeWordState } from "../../../core/contracts/wake-word.contracts.js";
export declare class WakeWordSupervisor {
    private readonly substrate;
    private readonly detector;
    constructor(substrate: BroccoliWakeWordSubstrate, detector: DeterministicWakeWord);
    feedAudio(chunk: Int16Array | Uint8Array): WakeWordFrameResult;
    configure(updates: Partial<WakeWordConfig>): void;
    getConfig(): WakeWordConfig;
    startListening(): void;
    pause(): void;
    resume(): void;
    mute(): void;
    unmute(): void;
    reset(): void;
    getState(): WakeWordState;
    getHistory(): readonly WakeWordFrameResult[];
    getMetrics(): WakeWordMetrics;
    isDeadMic(): boolean;
}
