/**
 * spill-vault-supervisor.ts
 *
 * Master supervisor coordinating symlink-safe tool result spilling,
 * multi-tier turn budget enforcement, and session-isolated persistence tracking
 * (Phase 117 / ADR-093 / Target #50).
 */
import { tmpdir } from "node:os";
import { join } from "node:path";
export class SpillVaultSupervisor {
    substrate;
    vault;
    defaultSpillDir;
    config;
    constructor(substrate, vault, spillDir, config) {
        this.substrate = substrate;
        this.vault = vault;
        this.defaultSpillDir = spillDir ?? join(tmpdir(), "lumi_spill_vault");
        this.config = {
            maxResultChars: config?.maxResultChars ?? 10_000,
            maxTurnBudgetChars: config?.maxTurnBudgetChars ?? 100_000,
            previewHeadChars: config?.previewHeadChars ?? 500,
            previewTailChars: config?.previewTailChars ?? 500,
            enabled: config?.enabled ?? true,
        };
    }
    /**
     * Persist a tool result if oversized and record in substrate.
     */
    persistResult(toolUseId, toolName, content, sessionId = "default_session") {
        const outcome = this.vault.maybePersistResult(toolUseId, toolName, content, sessionId, this.defaultSpillDir, this.config);
        if (outcome.persisted) {
            this.substrate.registerPersistedResult(outcome.persisted);
        }
        return outcome;
    }
    /**
     * Enforce aggregate character budget across multiple tool results.
     */
    enforceTurnBudget(results, sessionId = "default_session") {
        const res = this.vault.enforceTurnBudget(results, sessionId, this.defaultSpillDir, this.config);
        if (res.outcome.spilledCount > 0) {
            this.substrate.recordBudgetEnforcement();
            for (const p of res.outcome.persistedResults) {
                this.substrate.registerPersistedResult(p);
            }
        }
        return res;
    }
    /**
     * Spill oversized hook-injected context to disk.
     */
    spillHook(contextText, sessionId = "default_session") {
        return this.vault.spillHookContext(contextText, sessionId, this.defaultSpillDir, this.config);
    }
    /**
     * Read raw content from persisted result or file path.
     */
    readPersistedContent(resultIdOrPath) {
        const descriptor = this.substrate.getPersistedResult(resultIdOrPath);
        const targetPath = descriptor ? descriptor.filePath : resultIdOrPath;
        return this.vault.readPersistedFile(targetPath);
    }
    listSessionResults(sessionId) {
        return this.substrate.listSessionResults(sessionId);
    }
    listAllResults() {
        return this.substrate.listAllResults();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    setConfig(config) {
        this.config = { ...this.config, ...config };
    }
    clear() {
        this.substrate.clear();
    }
}
