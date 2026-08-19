/**
 * broccoli-file-safety-substrate.ts
 *
 * In-memory Broccolidb repository storing file safety rules, safe root policies,
 * custom denied paths, audit logs, and evaluation metrics (Phase 126 / ADR-102 / Target #59).
 */
import type { FileSafetyMetrics, FileSafetyPolicyConfig, FileSafetyWorkspaceSnapshot } from "../../../core/contracts/file-safety.contracts.js";
export declare class BroccoliFileSafetySubstrate {
    private config;
    private totalEvaluations;
    private writesAllowed;
    private writesDenied;
    private readsEvaluated;
    private approvalsRequired;
    setConfig(config: Partial<FileSafetyPolicyConfig>): void;
    getConfig(): FileSafetyPolicyConfig;
    addSafeRoot(rootPath: string): void;
    addCustomDeniedPath(path: string): void;
    addCustomDeniedPrefix(prefix: string): void;
    recordEvaluation(isWrite: boolean, allowed: boolean, requiresApproval: boolean): void;
    getMetrics(): FileSafetyMetrics;
    createSnapshot(snapshotId: string): FileSafetyWorkspaceSnapshot;
    restoreSnapshot(snapshot: FileSafetyWorkspaceSnapshot): void;
    clear(): void;
}
