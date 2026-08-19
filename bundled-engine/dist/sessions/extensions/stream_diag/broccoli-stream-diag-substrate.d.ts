/**
 * broccoli-stream-diag-substrate.ts
 *
 * In-memory Broccolidb repository storing stream attempts, drop events,
 * upstream header records, and performance metrics (Phase 130 / ADR-106 / Target #63).
 */
import type { StreamDiagConfig, StreamDiagnosticAttempt, StreamDiagMetrics, StreamDiagWorkspaceSnapshot, StreamDropEvent } from "../../../core/contracts/stream-diag.contracts.js";
export declare class BroccoliStreamDiagSubstrate {
    private config;
    private attempts;
    private dropEvents;
    private metrics;
    setConfig(config: Partial<StreamDiagConfig>): void;
    getConfig(): StreamDiagConfig;
    recordAttempt(attempt: StreamDiagnosticAttempt): void;
    getAttempt(attemptId: string): StreamDiagnosticAttempt | undefined;
    getAllAttempts(): StreamDiagnosticAttempt[];
    recordDropEvent(event: StreamDropEvent): void;
    getDropEvents(): StreamDropEvent[];
    recordStreamSuccess(bytes: number, chunks: number, ttfbMs?: number, elapsedMs?: number): void;
    private recalculateMetrics;
    getMetrics(): StreamDiagMetrics;
    createSnapshot(snapshotId: string): StreamDiagWorkspaceSnapshot;
    restoreSnapshot(snapshot: StreamDiagWorkspaceSnapshot): void;
    clear(): void;
}
