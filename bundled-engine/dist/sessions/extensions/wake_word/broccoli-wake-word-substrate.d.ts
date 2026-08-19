/**
 * broccoli-wake-word-substrate.ts
 *
 * In-memory Broccolidb repository storing active wake-word detector state,
 * trigger events, acoustic frame statistics, and detection metrics
 * (Phase 121 / ADR-097 / Target #54).
 */
import type { WakeWordConfig, WakeWordFrameResult, WakeWordMetrics, WakeWordState, WakeWordWorkspaceSnapshot } from "../../../core/contracts/wake-word.contracts.js";
export declare class BroccoliWakeWordSubstrate {
    private state;
    private config;
    private readonly history;
    private framesProcessed;
    private triggersCount;
    private falsePositiveRejections;
    private totalRmsAccumulated;
    private silentFramesCount;
    setState(state: WakeWordState): void;
    getState(): WakeWordState;
    setConfig(config: Partial<WakeWordConfig>): void;
    getConfig(): WakeWordConfig;
    recordFrame(result: WakeWordFrameResult): void;
    getHistory(): readonly WakeWordFrameResult[];
    getMetrics(): WakeWordMetrics;
    createSnapshot(snapshotId: string): WakeWordWorkspaceSnapshot;
    restoreSnapshot(snapshot: WakeWordWorkspaceSnapshot): void;
    clear(): void;
}
