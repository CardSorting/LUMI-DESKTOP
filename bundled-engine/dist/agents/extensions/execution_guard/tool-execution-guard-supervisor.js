/**
 * tool-execution-guard-supervisor.ts
 *
 * Master supervisor coordinating tool batch segmentation, parallelism scheduling,
 * and loop guardrail policies (Phase 94 / ADR-046 / Target #85).
 */
import { DeterministicToolSegmenter } from "../../../tooling/extensions/execution_guard/deterministic-tool-segmenter.js";
import { BroccoliExecutionGuardSubstrate } from "../../../sessions/extensions/execution_guard/broccoli-execution-guard-substrate.js";
import { ExecutionGuardSnapshotManager } from "../../../sessions/extensions/execution_guard/execution-guard-snapshot-manager.js";
import { BroccoliViewRenderer } from "../../../sessions/extensions/substrate/broccolidb-view-renderer.js";
export class ToolExecutionGuardSupervisor {
    segmenter;
    substrate;
    snapshotManager;
    constructor(segmenter, substrate, snapshotManager) {
        this.segmenter = segmenter;
        this.substrate = substrate;
        this.snapshotManager = snapshotManager ?? new ExecutionGuardSnapshotManager(substrate);
    }
    /**
     * Plans batch segments for a series of requested tool calls.
     */
    planSegments(toolCalls) {
        const segments = this.segmenter.planBatchSegments(toolCalls);
        this.substrate.setLatestSegments(segments);
        return segments;
    }
    /**
     * Evaluates if a tool invocation triggers a loop guardrail.
     */
    checkLoopGuardrail(frameIndex, toolName, parameters) {
        const decision = this.segmenter.evaluateLoopGuardrail(toolName, parameters);
        if (decision.action !== "allow") {
            const record = {
                frameIndex,
                toolName,
                argsHash: decision.duplicateCallHash ?? "",
                repetitionCount: decision.repetitionCount,
                actionTaken: decision.action,
                timestamp: Date.now(),
            };
            this.substrate.recordViolation(record);
        }
        return decision;
    }
    /**
     * Retrieves all loop violation records.
     */
    getViolations() {
        return this.substrate.getViolations();
    }
    getViolationRows() {
        return this.substrate.getViolationRows();
    }
    getViolation(id) {
        return this.substrate.getViolation(id);
    }
    removeViolation(id) {
        return this.substrate.removeViolation(id);
    }
    /**
     * Retrieves the latest planned segments / plans.
     */
    getLatestSegments() {
        return this.substrate.getLatestSegments();
    }
    getPlans() {
        return this.substrate.getPlans();
    }
    getPlanById(planId) {
        return this.substrate.getPlanById(planId);
    }
    getGroupedPlans(groupBy, sortBy, direction) {
        return this.substrate.getGroupedPlans(groupBy, sortBy, direction);
    }
    queryPlansDsl(filter) {
        return this.substrate.queryPlansDsl(filter);
    }
    bulkPurgePlans(options) {
        return this.substrate.bulkPurgePlans(options);
    }
    /**
     * Taxonomy registration and dynamic classification
     */
    registerIdempotentTool(toolName) {
        this.segmenter.registerIdempotentTool(toolName);
    }
    registerMutatingTool(toolName) {
        this.segmenter.registerMutatingTool(toolName);
    }
    isMutatingTool(toolName) {
        return this.segmenter.isMutatingTool(toolName);
    }
    isMutating(toolName) {
        return this.isMutatingTool(toolName);
    }
    /**
     * Configuration management
     */
    setConfig(config) {
        this.segmenter.setConfig(config);
        this.substrate.setConfig(config);
    }
    updateConfig(config) {
        this.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    /**
     * SLA Health & Metrics Telemetry
     */
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getMetricsReport() {
        return this.substrate.getMetricsReport();
    }
    /**
     * Multi-Criteria Swimlanes
     */
    getGroupedViolations(groupBy, sortBy, direction) {
        return this.substrate.getGroupedViolations(groupBy, sortBy, direction);
    }
    /**
     * Natural Query DSL Search
     */
    queryViolationsDsl(query) {
        return this.substrate.queryViolationsDsl(query);
    }
    /**
     * Atomic Bulk Mutations & Undo/Redo
     */
    bulkPurgeViolations(target) {
        return this.substrate.bulkPurgeViolations(target);
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    getUndoStackDepth() {
        return this.substrate.getUndoStackDepth();
    }
    getRedoStackDepth() {
        return this.substrate.getRedoStackDepth();
    }
    /**
     * Frame Snapshot Management
     */
    createSnapshot(reason) {
        const frameIndex = Date.now();
        this.snapshotManager.captureFrame(frameIndex);
        return `snap-${frameIndex}`;
    }
    restoreSnapshot(snapshotId) {
        if (typeof snapshotId === "number") {
            return this.snapshotManager.rewindToFrame(snapshotId);
        }
        const match = snapshotId.match(/(\d+)/);
        const frame = match ? parseInt(match[1], 10) : 1;
        return this.snapshotManager.rewindToFrame(frame);
    }
    listSnapshots() {
        return this.snapshotManager.listSnapshots();
    }
    /**
     * Terminal ANSI Dashboards and Cards
     */
    renderDashboard() {
        return BroccoliViewRenderer.renderToolExecutionGuardDashboard(this.getMetrics());
    }
    renderPlanCard(plan) {
        if (plan && typeof plan === "object" && "segmentIndex" in plan) {
            const p = plan;
            return BroccoliViewRenderer.renderToolExecutionSegmentCard({
                segmentIndex: p.segmentIndex,
                mode: p.mode,
                toolCalls: p.toolCalls,
                isMutating: p.isMutating,
            });
        }
        return BroccoliViewRenderer.renderToolExecutionSegmentCard({
            segmentIndex: 0,
            mode: "sequential",
            toolCalls: [],
            isMutating: false,
        });
    }
    renderViolationCard(violation) {
        if (violation && typeof violation === "object") {
            const v = violation;
            return BroccoliViewRenderer.renderToolExecutionViolationCard({
                toolName: v.toolName ?? "unknown",
                frameIndex: v.frameIndex ?? 0,
                repetitionCount: v.repetitionCount ?? 1,
                actionTaken: v.actionTaken ?? "warn",
            });
        }
        return BroccoliViewRenderer.renderToolExecutionViolationCard({
            toolName: "unknown",
            frameIndex: 0,
            repetitionCount: 1,
            actionTaken: "warn",
        });
    }
    /**
     * Multi-Format Exporters
     */
    exportInteractiveHtmlView() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdownReport() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsvReport() {
        return this.substrate.exportCsvReport();
    }
    exportPlansMarkdown() {
        return this.substrate.exportPlansMarkdown();
    }
    exportPlansHtml() {
        return this.substrate.exportPlansHtml();
    }
    exportPlansCsv() {
        return this.substrate.exportPlansCsv();
    }
    exportViolationsMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportViolationsHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportViolationsCsv() {
        return this.substrate.exportCsvReport();
    }
    /**
     * Formatting Helpers
     */
    formatSegment(segment) {
        return this.segmenter.formatSegment(segment);
    }
    formatLoopDecision(decision) {
        return this.segmenter.formatLoopDecision(decision);
    }
    formatViolationRecord(record) {
        return this.segmenter.formatViolationRecord(record);
    }
    formatGuardMetrics(metrics) {
        return this.segmenter.formatGuardMetrics(metrics);
    }
    getSubstrate() {
        return this.substrate;
    }
    getSegmenter() {
        return this.segmenter;
    }
    getSnapshotManager() {
        return this.snapshotManager;
    }
    clear() {
        this.segmenter.clear();
        this.substrate.clear();
        this.snapshotManager.clear();
    }
}
