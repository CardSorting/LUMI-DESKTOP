/**
 * context-breakdown-supervisor.ts
 *
 * Master supervisor coordinating live context token estimation, categorical attribution,
 * compression threshold monitoring, and telemetry ledgers (Phase 127 / ADR-103 / Target #60).
 */
import type { BroccoliContextBreakdownSubstrate } from "../../../sessions/extensions/context_breakdown/broccoli-context-breakdown-substrate.js";
import type { DeterministicContextBreakdownEngine } from "./deterministic-context-breakdown-engine.js";
import type { ContextBreakdownConfig, ContextBreakdownMetrics, ContextBreakdownReport } from "../../../core/contracts/context-breakdown.contracts.js";
export declare class ContextBreakdownSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliContextBreakdownSubstrate, engine: DeterministicContextBreakdownEngine);
    configure(config: Partial<ContextBreakdownConfig>): void;
    getConfig(): ContextBreakdownConfig;
    /**
     * Computes a full categorical token breakdown, records metrics, and caches the latest report.
     */
    computeBreakdown(params: {
        systemPrompt?: string;
        rulesText?: string;
        skillsText?: string;
        memoryText?: string;
        tools?: Array<{
            name: string;
            [key: string]: unknown;
        }>;
        messages?: Array<{
            role: string;
            content: string;
        }>;
        model?: string;
        maxContextTokens?: number;
    }): ContextBreakdownReport;
    /**
     * Returns ASCII bar for latest report or a freshly computed report.
     */
    renderBar(report?: ContextBreakdownReport, width?: number): string;
    /**
     * Checks if latest reported token volume is approaching the compression threshold.
     */
    isCompressionImminent(): boolean;
    getLatestReport(): ContextBreakdownReport | undefined;
    getMetrics(): ContextBreakdownMetrics;
    clear(): void;
}
