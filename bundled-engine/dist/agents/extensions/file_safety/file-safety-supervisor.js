/**
 * file-safety-supervisor.ts
 *
 * Master supervisor coordinating path normalization, write mutation evaluation,
 * safe root policy enforcement, and audit metrics (Phase 126 / ADR-102 / Target #59).
 */
export class FileSafetySupervisor {
    substrate;
    guard;
    constructor(substrate, guard) {
        this.substrate = substrate;
        this.guard = guard;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    addSafeRoot(rootPath) {
        this.substrate.addSafeRoot(rootPath);
    }
    addCustomDeniedPath(path) {
        this.substrate.addCustomDeniedPath(path);
    }
    addCustomDeniedPrefix(prefix) {
        this.substrate.addCustomDeniedPrefix(prefix);
    }
    /**
     * Pre-flight evaluates if a target write path is safe, denied, or requires approval.
     */
    checkWrite(targetPath, cwd = process.cwd()) {
        const config = this.substrate.getConfig();
        const evaluation = this.guard.evaluateWrite(targetPath, config, cwd);
        const requiresApproval = evaluation.verdict === "approval_required";
        this.substrate.recordEvaluation(true, evaluation.allowed, requiresApproval);
        return evaluation;
    }
    /**
     * Evaluates if a target read path accesses a sensitive secret store.
     */
    checkRead(targetPath, cwd = process.cwd()) {
        const evaluation = this.guard.evaluateRead(targetPath, cwd);
        this.substrate.recordEvaluation(false, true, false);
        return evaluation;
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    clear() {
        this.substrate.clear();
    }
}
