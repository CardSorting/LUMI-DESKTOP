/**
 * terminal-cleaner-supervisor.ts
 *
 * Master supervisor coordinating text output sanitization, display safety,
 * opaque document protections, health matrix audits, and operational metrics (Phase 136 / ADR-112 / Target #76).
 */
import type { BroccoliTerminalCleanerSubstrate } from "../../../sessions/extensions/terminal_cleaner/broccoli-terminal-cleaner-substrate.js";
import type { DeterministicTerminalCleanerEngine } from "./deterministic-terminal-cleaner-engine.js";
import type { AnsiCleanMode, BinaryAssetClassification, TerminalCleanerConfig, TerminalCleanerDslQueryFilter, TerminalCleanerGroupBy, TerminalCleanerHealthAuditReport, TerminalCleanerMetricsReport, TerminalCleanerSortBy, TerminalCleanerSortDirection, TerminalCleanResult } from "../../../core/contracts/terminal-cleaner.contracts.js";
export declare class TerminalCleanerSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliTerminalCleanerSubstrate, engine: DeterministicTerminalCleanerEngine);
    getSubstrate(): BroccoliTerminalCleanerSubstrate;
    getEngine(): DeterministicTerminalCleanerEngine;
    configure(config: Partial<TerminalCleanerConfig>): void;
    getConfig(): TerminalCleanerConfig;
    getMetrics(): TerminalCleanerMetricsReport;
    auditHealth(): TerminalCleanerHealthAuditReport;
    /**
     * Strips ANSI escape sequences from text (e.g. before returning tool output to LLM).
     */
    stripAnsi(text: string): string;
    /**
     * Sanitizes untrusted text for safe terminal display, eliminating control bytes and \r spoofing.
     */
    sanitizeDisplayText(text: string): string;
    /**
     * Performs high-precision text cleaning and returns detailed telemetry.
     */
    cleanWithMetrics(text: string, mode?: AnsiCleanMode): TerminalCleanResult;
    /**
     * Classifies a path as text, binary, opaque_document, or pdf.
     */
    classifyPath(filePath: string): BinaryAssetClassification;
    /**
     * Checks whether a path can safely receive a plain-text write/patch.
     */
    canWriteAsText(filePath: string): {
        allowed: boolean;
        reason?: string;
    };
    getGroupedEvents(groupBy?: TerminalCleanerGroupBy, sortBy?: TerminalCleanerSortBy, direction?: TerminalCleanerSortDirection): readonly import("../../../core/contracts/terminal-cleaner.contracts.js").TerminalCleanerGroupedLane[];
    queryDsl(query: TerminalCleanerDslQueryFilter | string): readonly import("../../../core/contracts/terminal-cleaner.contracts.js").TerminalCleanEventRow[];
    bulkPurge(ids: readonly string[]): import("../../../core/contracts/terminal-cleaner.contracts.js").TerminalCleanerBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
}
