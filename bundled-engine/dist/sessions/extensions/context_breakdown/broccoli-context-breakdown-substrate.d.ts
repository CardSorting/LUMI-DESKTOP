/**
 * broccoli-context-breakdown-substrate.ts
 *
 * In-memory Broccolidb repository storing context breakdown reports, token capacity metrics,
 * utilization trends, and configuration parameters (Phase 127 / ADR-103 / Target #60).
 */
import type { ContextBreakdownConfig, ContextBreakdownMetrics, ContextBreakdownReport, ContextBreakdownWorkspaceSnapshot } from "../../../core/contracts/context-breakdown.contracts.js";
export declare class BroccoliContextBreakdownSubstrate {
    private config;
    private latestReport?;
    private totalBreakdowns;
    private sumTokens;
    private maxTokensObserved;
    private lastUtilizationPercent;
    setConfig(config: Partial<ContextBreakdownConfig>): void;
    getConfig(): ContextBreakdownConfig;
    setLatestReport(report: ContextBreakdownReport): void;
    getLatestReport(): ContextBreakdownReport | undefined;
    getMetrics(): ContextBreakdownMetrics;
    createSnapshot(snapshotId: string): ContextBreakdownWorkspaceSnapshot;
    restoreSnapshot(snapshot: ContextBreakdownWorkspaceSnapshot): void;
    clear(): void;
}
