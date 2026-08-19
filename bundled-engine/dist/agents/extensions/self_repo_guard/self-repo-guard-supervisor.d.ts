/**
 * self-repo-guard-supervisor.ts
 *
 * Master supervisor managing command inspection before shell execution,
 * running source root auto-discovery, health matrix audits, and metrics aggregation (Phase 138 / ADR-114 / Target #78).
 */
import type { BroccoliSelfRepoGuardSubstrate } from "../../../sessions/extensions/self_repo_guard/broccoli-self-repo-guard-substrate.js";
import type { DeterministicSelfRepoGuardEngine } from "./deterministic-self-repo-guard-engine.js";
import type { GitOperationSafety, SelfRepoGuardConfig, SelfRepoGuardDslQueryFilter, SelfRepoGuardGroupBy, SelfRepoGuardHealthAuditReport, SelfRepoGuardIncident, SelfRepoGuardIncidentRow, SelfRepoGuardMetrics, SelfRepoGuardMetricsReport, SelfRepoGuardSortBy, SelfRepoGuardSortDirection, SelfRepoGuardVerdict } from "../../../core/contracts/self-repo-guard.contracts.js";
export declare class SelfRepoGuardSupervisor {
    private readonly substrate;
    private readonly engine;
    private cachedRunningRoot;
    constructor(substrate: BroccoliSelfRepoGuardSubstrate, engine: DeterministicSelfRepoGuardEngine);
    getSubstrate(): BroccoliSelfRepoGuardSubstrate;
    getEngine(): DeterministicSelfRepoGuardEngine;
    configure(config: Partial<SelfRepoGuardConfig>): void;
    getConfig(): SelfRepoGuardConfig;
    getMetrics(): SelfRepoGuardMetrics;
    getMetricsReport(): SelfRepoGuardMetricsReport;
    auditHealth(): SelfRepoGuardHealthAuditReport;
    getIncidents(): readonly SelfRepoGuardIncident[];
    /**
     * Resolves the running source root directory backing this process.
     */
    getRunningSourceRoot(): string;
    /**
     * Inspects a shell command before execution to ensure it does not destructively mutate the running source tree.
     */
    inspectShellCommand(command: string, cwd?: string): SelfRepoGuardVerdict;
    /**
     * Classifies a git operation safety level.
     */
    classifyGitOperation(subcommand: string, args: readonly string[]): GitOperationSafety;
    getGroupedIncidents(groupBy?: SelfRepoGuardGroupBy, sortBy?: SelfRepoGuardSortBy, direction?: SelfRepoGuardSortDirection): readonly import("../../../core/contracts/self-repo-guard.contracts.js").SelfRepoGuardGroupedLane[];
    queryDsl(query: SelfRepoGuardDslQueryFilter | string): readonly SelfRepoGuardIncidentRow[];
    bulkPurge(ids: readonly string[]): import("../../../core/contracts/self-repo-guard.contracts.js").SelfRepoGuardBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
}
