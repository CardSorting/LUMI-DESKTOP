/**
 * subdir-hints-supervisor.ts
 *
 * Master supervisor coordinating progressive subdirectory context discovery,
 * dynamic instruction hints, SHA-256 deduplication, and prefix-cache preservation
 * (Phase 129 / ADR-105 / Target #84).
 */
import type { BroccoliSubdirHintsSubstrate } from "../../../sessions/extensions/subdir_hints/broccoli-subdir-hints-substrate.js";
import type { DeterministicSubdirHintEngine } from "./deterministic-subdir-hint-engine.js";
import type { DiscoveredSubdirHint, SubdirectoryHintRow, SubdirectoryHintsBulkMutationResult, SubdirectoryHintsConfig, SubdirectoryHintsDslQueryFilter, SubdirectoryHintsGroupBy, SubdirectoryHintsGroupedLane, SubdirectoryHintsHealthAuditReport, SubdirectoryHintsMetrics, SubdirectoryHintsMetricsReport, SubdirectoryHintsSortBy, SubdirectoryHintsSortDirection, SubdirHintDiscoveryResult } from "../../../core/contracts/subdirectory-hints.contracts.js";
export declare class SubdirHintsSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliSubdirHintsSubstrate, engine: DeterministicSubdirHintEngine);
    getSubstrate(): BroccoliSubdirHintsSubstrate;
    getEngine(): DeterministicSubdirHintEngine;
    configure(config: Partial<SubdirectoryHintsConfig>): void;
    getConfig(): SubdirectoryHintsConfig;
    registerVirtualHint(directoryPath: string, filename: string, content: string): void;
    getDiscoveredHints(): readonly DiscoveredSubdirHint[];
    getMetrics(): SubdirectoryHintsMetrics;
    getMetricsReport(): SubdirectoryHintsMetricsReport;
    auditHealth(): SubdirectoryHintsHealthAuditReport;
    /**
     * Inspects tool arguments and loads any progressive subdirectory hints on first access.
     */
    checkToolCall(toolName: string, args?: Record<string, unknown>): Promise<SubdirHintDiscoveryResult>;
    getGroupedHints(groupBy?: SubdirectoryHintsGroupBy, sortBy?: SubdirectoryHintsSortBy, direction?: SubdirectoryHintsSortDirection): readonly SubdirectoryHintsGroupedLane[];
    queryDsl(query: SubdirectoryHintsDslQueryFilter | string): readonly SubdirectoryHintRow[];
    bulkPurge(hintKeys: readonly string[]): SubdirectoryHintsBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
}
