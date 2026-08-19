/**
 * self-repo-guard-supervisor.ts
 *
 * Master supervisor managing command inspection before shell execution,
 * running source root auto-discovery, health matrix audits, and metrics aggregation (Phase 138 / ADR-114 / Target #78).
 */
import * as fs from "node:fs";
import * as path from "node:path";
export class SelfRepoGuardSupervisor {
    substrate;
    engine;
    cachedRunningRoot = null;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    getSubstrate() {
        return this.substrate;
    }
    getEngine() {
        return this.engine;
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
    getMetricsReport() {
        return this.substrate.getMetricsReport();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getIncidents() {
        return this.substrate.getIncidents();
    }
    /**
     * Resolves the running source root directory backing this process.
     */
    getRunningSourceRoot() {
        const config = this.substrate.getConfig();
        if (config.runningSourceRoot) {
            return path.resolve(config.runningSourceRoot);
        }
        if (this.cachedRunningRoot) {
            return this.cachedRunningRoot;
        }
        let candidate = process.cwd();
        while (candidate && candidate !== path.dirname(candidate)) {
            if (fs.existsSync(path.join(candidate, ".git"))) {
                this.cachedRunningRoot = candidate;
                return candidate;
            }
            candidate = path.dirname(candidate);
        }
        this.cachedRunningRoot = process.cwd();
        return this.cachedRunningRoot;
    }
    /**
     * Inspects a shell command before execution to ensure it does not destructively mutate the running source tree.
     */
    inspectShellCommand(command, cwd) {
        const config = this.substrate.getConfig();
        this.substrate.recordCommandInspected();
        if (!config.enabled) {
            return { allowed: true };
        }
        const effectiveCwd = cwd ? path.resolve(cwd) : process.cwd();
        const runningRoot = this.getRunningSourceRoot();
        const verdict = this.engine.evaluateCommand(command, effectiveCwd, runningRoot, config);
        if (!verdict.allowed) {
            const incident = {
                incidentId: `inc-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
                timestamp: Date.now(),
                command,
                targetPath: verdict.targetPath || effectiveCwd,
                runningRoot,
                operation: verdict.operation || "git",
                reason: verdict.reason || "Destructive worktree mutation blocked",
            };
            this.substrate.recordIncident(incident);
        }
        else {
            this.substrate.recordSafeOperation();
        }
        return verdict;
    }
    /**
     * Classifies a git operation safety level.
     */
    classifyGitOperation(subcommand, args) {
        return this.engine.classifyGitOperation(subcommand, args);
    }
    getGroupedIncidents(groupBy, sortBy, direction) {
        return this.substrate.getGroupedIncidents(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryIncidentsDsl(query);
    }
    bulkPurge(ids) {
        return this.substrate.bulkPurgeIncidents(ids);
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
}
