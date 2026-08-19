/**
 * code-execution-supervisor.ts
 *
 * Master Code Execution Supervisor orchestrating sandboxed script execution,
 * programmatic tool calling, security policy enforcement, and SLA health audits (Phase 82 / ADR-034).
 */
import { DeterministicCodeExecutor } from "../../../tooling/extensions/execution/deterministic-code-executor.js";
import { BroccoliExecutionSubstrate } from "../../../sessions/extensions/execution/broccoli-execution-substrate.js";
export class CodeExecutionSupervisor {
    executor;
    substrate;
    currentFrame;
    toolDispatcher;
    availableTools = [];
    constructor(executor, substrate) {
        this.executor = executor ?? new DeterministicCodeExecutor();
        this.substrate = substrate ?? new BroccoliExecutionSubstrate();
        this.currentFrame = 1;
    }
    setToolDispatcher(dispatcher, tools = []) {
        this.toolDispatcher = dispatcher;
        this.availableTools = tools;
    }
    setFrameIndex(frame) {
        this.currentFrame = frame;
    }
    /**
     * Executes a code snippet in the sandbox environment.
     */
    async executeCode(code, language = "javascript", context = {}, toolHandler) {
        const record = await this.executor.executeCode(code, language, context, toolHandler);
        this.substrate.recordExecution(record);
        return record;
    }
    /**
     * Evaluates a runbook script with programmatic tool call capability.
     */
    async evaluateScript(script, toolsAvailable = []) {
        return this.executeCode(script, "javascript", {
            maxToolCalls: toolsAvailable.length > 0 ? 50 : 0,
            securityPolicy: "standard_ephemeral",
        }, async (name, args) => {
            return { status: "executed", tool: name, args };
        });
    }
    // ---------------------------------------------------------------------------
    // Queries & Diagnostics
    // ---------------------------------------------------------------------------
    getExecution(id) {
        return this.substrate.getExecution(id) ?? this.executor.getExecution(id);
    }
    listExecutions(limit = 20) {
        return this.substrate.listExecutions(limit);
    }
    listToolCalls(executionId, limit = 50) {
        return this.substrate.listToolCalls(executionId, limit);
    }
    auditHealth() {
        return this.substrate.auditExecutionHealth();
    }
    getMetrics() {
        return this.substrate.getExecutionMetrics();
    }
    getGroupedExecutions(groupBy, sortBy, direction) {
        return this.substrate.getGroupedExecutions(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryExecutionsDsl(query);
    }
    bulkPurge(executionIds) {
        this.executor.bulkPurgeRecords(executionIds);
        return this.substrate.bulkPurgeRecords(executionIds);
    }
    getStats() {
        return this.substrate.exportSnapshot();
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
    getExecutor() {
        return this.executor;
    }
    getSubstrate() {
        return this.substrate;
    }
}
