/**
 * broccoli-context-breakdown-substrate.ts
 *
 * In-memory Broccolidb repository storing context breakdown reports, token capacity metrics,
 * utilization trends, and configuration parameters (Phase 127 / ADR-103 / Target #60).
 */
import { DEFAULT_CONTEXT_BREAKDOWN_CONFIG } from "../../../core/contracts/context-breakdown.contracts.js";
export class BroccoliContextBreakdownSubstrate {
    config = { ...DEFAULT_CONTEXT_BREAKDOWN_CONFIG };
    latestReport;
    totalBreakdowns = 0;
    sumTokens = 0;
    maxTokensObserved = 0;
    lastUtilizationPercent = 0;
    setConfig(config) {
        this.config = { ...this.config, ...config };
    }
    getConfig() {
        return { ...this.config };
    }
    setLatestReport(report) {
        this.latestReport = {
            ...report,
            categories: report.categories.map((c) => ({ ...c })),
        };
        this.totalBreakdowns++;
        this.sumTokens += report.totalTokens;
        if (report.totalTokens > this.maxTokensObserved) {
            this.maxTokensObserved = report.totalTokens;
        }
        this.lastUtilizationPercent = report.utilizationPercent;
    }
    getLatestReport() {
        if (!this.latestReport)
            return undefined;
        return {
            ...this.latestReport,
            categories: this.latestReport.categories.map((c) => ({ ...c })),
        };
    }
    getMetrics() {
        return {
            totalBreakdowns: this.totalBreakdowns,
            avgTokensComputed: this.totalBreakdowns > 0 ? Math.round(this.sumTokens / this.totalBreakdowns) : 0,
            maxTokensObserved: this.maxTokensObserved,
            lastUtilizationPercent: this.lastUtilizationPercent,
        };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            latestReport: this.getLatestReport(),
            config: this.getConfig(),
            metrics: this.getMetrics(),
        };
    }
    restoreSnapshot(snapshot) {
        this.config = { ...snapshot.config };
        this.latestReport = snapshot.latestReport
            ? {
                ...snapshot.latestReport,
                categories: snapshot.latestReport.categories.map((c) => ({ ...c })),
            }
            : undefined;
        this.totalBreakdowns = snapshot.metrics.totalBreakdowns;
        this.maxTokensObserved = snapshot.metrics.maxTokensObserved;
        this.lastUtilizationPercent = snapshot.metrics.lastUtilizationPercent;
        this.sumTokens = snapshot.metrics.avgTokensComputed * snapshot.metrics.totalBreakdowns;
    }
    clear() {
        this.config = { ...DEFAULT_CONTEXT_BREAKDOWN_CONFIG };
        this.latestReport = undefined;
        this.totalBreakdowns = 0;
        this.sumTokens = 0;
        this.maxTokensObserved = 0;
        this.lastUtilizationPercent = 0;
    }
}
