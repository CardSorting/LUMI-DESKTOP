/**
 * file-safety-supervisor.ts
 *
 * Master supervisor coordinating path normalization, write mutation evaluation,
 * safe root policy enforcement, and audit metrics (Phase 126 / ADR-102 / Target #59).
 */
import type { BroccoliFileSafetySubstrate } from "../../../sessions/extensions/file_safety/broccoli-file-safety-substrate.js";
import type { DeterministicFileSafetyGuard } from "./deterministic-file-safety-guard.js";
import type { FileSafetyEvaluation, FileSafetyMetrics, FileSafetyPolicyConfig } from "../../../core/contracts/file-safety.contracts.js";
export declare class FileSafetySupervisor {
    private readonly substrate;
    private readonly guard;
    constructor(substrate: BroccoliFileSafetySubstrate, guard: DeterministicFileSafetyGuard);
    configure(config: Partial<FileSafetyPolicyConfig>): void;
    getConfig(): FileSafetyPolicyConfig;
    addSafeRoot(rootPath: string): void;
    addCustomDeniedPath(path: string): void;
    addCustomDeniedPrefix(prefix: string): void;
    /**
     * Pre-flight evaluates if a target write path is safe, denied, or requires approval.
     */
    checkWrite(targetPath: string, cwd?: string): FileSafetyEvaluation;
    /**
     * Evaluates if a target read path accesses a sensitive secret store.
     */
    checkRead(targetPath: string, cwd?: string): FileSafetyEvaluation;
    getMetrics(): FileSafetyMetrics;
    clear(): void;
}
