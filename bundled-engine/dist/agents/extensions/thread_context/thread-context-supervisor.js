/**
 * thread-context-supervisor.ts
 *
 * Master supervisor coordinating thread context creation, worker wrapper propagation,
 * fail-closed approval evaluation, and zero-leak cleanup (Phase 133 / ADR-109 / Target #66).
 */
export class ThreadContextSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getAuditLogs() {
        return this.substrate.listDispatches();
    }
    getAllContexts() {
        return this.substrate.getAllContexts();
    }
    getActiveContext() {
        const store = this.engine.getActiveContextStore();
        return store?.descriptor;
    }
    /**
     * Spawns and registers a new async turn context.
     */
    spawnContext(params) {
        const contextId = `ctx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const descriptor = {
            contextId,
            parentSessionId: params.parentSessionId,
            platform: params.platform,
            hasApprovalCallback: !!params.hasApprovalCallback,
            hasSudoCallback: !!params.hasSudoCallback,
            isInteractive: params.isInteractive !== false,
            createdAt: Date.now(),
            metadata: params.metadata || {},
        };
        this.substrate.registerContext(descriptor);
        return descriptor;
    }
    /**
     * Executes a target function inside a fully-bound AsyncLocalStorage context with fail-closed callbacks.
     */
    async runInContext(descriptor, callbacks, fn) {
        const store = {
            descriptor: {
                ...descriptor,
                hasApprovalCallback: !!callbacks.approvalCallback,
                hasSudoCallback: !!callbacks.sudoPasswordCallback,
            },
            approvalCallback: callbacks.approvalCallback,
            sudoPasswordCallback: callbacks.sudoPasswordCallback,
        };
        this.substrate.recordWrappedExecution();
        return await this.engine.runWithStore(store, async () => {
            try {
                return await fn();
            }
            finally {
                // Zero-leak guarantee: clean up references
                this.substrate.removeContext(descriptor.contextId);
            }
        });
    }
    /**
     * Wraps an asynchronous task to propagate the parent async context into worker/background dispatches.
     */
    wrapWorkerDispatch(target) {
        this.substrate.recordWrappedExecution();
        return this.engine.propagateContext(target);
    }
    /**
     * Evaluates security approval for a command, enforcing fail-closed policies on missing callbacks.
     */
    async requestDangerousApproval(command, reason) {
        const config = this.substrate.getConfig();
        const result = await this.engine.evaluateApproval(command, reason, config);
        const activeCtx = this.getActiveContext();
        const contextId = activeCtx?.contextId || "unbound-context";
        if (result.failClosed) {
            this.substrate.recordFailClosedBlock(contextId, command, result.rationale);
        }
        else {
            this.substrate.recordAudit({
                id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                timestamp: Date.now(),
                contextId,
                action: "approval_resolved",
                commandOrTask: command,
                approved: result.approved,
                details: result.rationale,
            });
        }
        return result;
    }
    /**
     * Resolves sudo password from current async context.
     */
    async requestSudo() {
        return await this.engine.evaluateSudo();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getGroupedContexts(groupBy, sortBy, direction) {
        return this.substrate.getGroupedContexts(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryContextsDsl(query);
    }
    bulkPurge(contextIds) {
        return this.substrate.bulkPurgeContexts(contextIds);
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
    getSubstrate() {
        return this.substrate;
    }
}
