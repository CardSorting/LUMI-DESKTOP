/**
 * tool-execution-guard-supervisor.ts
 *
 * Master supervisor coordinating tool batch segmentation, parallelism scheduling,
 * and loop guardrail policies (Phase 94 / ADR-046 / Target #85).
 */
import type { LoopGuardrailDecision, ToolCallItem, ToolExecutionBatchSegment, ToolExecutionGuardBulkMutationResult, ToolExecutionGuardConfig, ToolExecutionGuardDslQueryFilter, ToolExecutionGuardGroupBy, ToolExecutionGuardGroupedLane, ToolExecutionGuardHealthAuditReport, ToolExecutionGuardMetrics, ToolExecutionGuardMetricsReport, ToolExecutionGuardSortBy, ToolExecutionGuardSortDirection, ToolExecutionSegmentRow, ToolLoopViolationRecord, ToolLoopViolationRow } from "../../../core/contracts/tool-execution-segment.contracts.js";
import { DeterministicToolSegmenter } from "../../../tooling/extensions/execution_guard/deterministic-tool-segmenter.js";
import { BroccoliExecutionGuardSubstrate } from "../../../sessions/extensions/execution_guard/broccoli-execution-guard-substrate.js";
import { ExecutionGuardSnapshotManager } from "../../../sessions/extensions/execution_guard/execution-guard-snapshot-manager.js";
export declare class ToolExecutionGuardSupervisor {
    private segmenter;
    private substrate;
    private snapshotManager;
    constructor(segmenter: DeterministicToolSegmenter, substrate: BroccoliExecutionGuardSubstrate, snapshotManager?: ExecutionGuardSnapshotManager);
    /**
     * Plans batch segments for a series of requested tool calls.
     */
    planSegments(toolCalls: readonly ToolCallItem[]): readonly ToolExecutionBatchSegment[];
    /**
     * Evaluates if a tool invocation triggers a loop guardrail.
     */
    checkLoopGuardrail(frameIndex: number, toolName: string, parameters: Record<string, unknown>): LoopGuardrailDecision;
    /**
     * Retrieves all loop violation records.
     */
    getViolations(): readonly ToolLoopViolationRecord[];
    getViolationRows(): readonly ToolLoopViolationRow[];
    getViolation(id: string): ToolLoopViolationRow | undefined;
    removeViolation(id: string): boolean;
    /**
     * Retrieves the latest planned segments / plans.
     */
    getLatestSegments(): readonly ToolExecutionBatchSegment[];
    getPlans(): readonly ToolExecutionBatchSegment[];
    getPlanById(planId: string): ToolExecutionBatchSegment | ToolExecutionSegmentRow | undefined;
    getGroupedPlans(groupBy?: ToolExecutionGuardGroupBy | string, sortBy?: ToolExecutionGuardSortBy | string, direction?: ToolExecutionGuardSortDirection): readonly ToolExecutionGuardGroupedLane[];
    queryPlansDsl(filter: ToolExecutionGuardDslQueryFilter | string): readonly ToolExecutionBatchSegment[];
    bulkPurgePlans(options?: {
        olderThanMs?: number;
    } | readonly string[]): ToolExecutionGuardBulkMutationResult;
    /**
     * Taxonomy registration and dynamic classification
     */
    registerIdempotentTool(toolName: string): void;
    registerMutatingTool(toolName: string): void;
    isMutatingTool(toolName: string): boolean;
    isMutating(toolName: string): boolean;
    /**
     * Configuration management
     */
    setConfig(config: Partial<ToolExecutionGuardConfig>): void;
    updateConfig(config: Partial<ToolExecutionGuardConfig>): void;
    getConfig(): ToolExecutionGuardConfig;
    /**
     * SLA Health & Metrics Telemetry
     */
    auditHealth(): ToolExecutionGuardHealthAuditReport;
    getMetrics(): ToolExecutionGuardMetrics;
    getMetricsReport(): ToolExecutionGuardMetricsReport;
    /**
     * Multi-Criteria Swimlanes
     */
    getGroupedViolations(groupBy?: ToolExecutionGuardGroupBy, sortBy?: ToolExecutionGuardSortBy, direction?: ToolExecutionGuardSortDirection): readonly ToolExecutionGuardGroupedLane[];
    /**
     * Natural Query DSL Search
     */
    queryViolationsDsl(query: ToolExecutionGuardDslQueryFilter | string): readonly ToolLoopViolationRow[];
    /**
     * Atomic Bulk Mutations & Undo/Redo
     */
    bulkPurgeViolations(target?: readonly string[] | {
        olderThanMs?: number;
    }): ToolExecutionGuardBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    getUndoStackDepth(): number;
    getRedoStackDepth(): number;
    /**
     * Frame Snapshot Management
     */
    createSnapshot(reason?: string): string;
    restoreSnapshot(snapshotId: string | number): boolean;
    listSnapshots(): Array<{
        id: string;
        frameIndex: number;
        timestamp: number;
        violationsCount: number;
    }>;
    /**
     * Terminal ANSI Dashboards and Cards
     */
    renderDashboard(): string;
    renderPlanCard(plan: unknown): string;
    renderViolationCard(violation: unknown): string;
    /**
     * Multi-Format Exporters
     */
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportPlansMarkdown(): string;
    exportPlansHtml(): string;
    exportPlansCsv(): string;
    exportViolationsMarkdown(): string;
    exportViolationsHtml(): string;
    exportViolationsCsv(): string;
    /**
     * Formatting Helpers
     */
    formatSegment(segment: ToolExecutionBatchSegment): string;
    formatLoopDecision(decision: LoopGuardrailDecision): string;
    formatViolationRecord(record: ToolLoopViolationRecord): string;
    formatGuardMetrics(metrics: ToolExecutionGuardMetrics): string;
    getSubstrate(): BroccoliExecutionGuardSubstrate;
    getSegmenter(): DeterministicToolSegmenter;
    getSnapshotManager(): ExecutionGuardSnapshotManager;
    clear(): void;
}
