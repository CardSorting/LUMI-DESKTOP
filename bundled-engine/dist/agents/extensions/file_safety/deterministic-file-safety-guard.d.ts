/**
 * deterministic-file-safety-guard.ts
 *
 * Pure TypeScript File Safety Mutation Guard, Path Firewall & Sensitive File Detection
 * (Phase 126 / ADR-102 / Target #59).
 */
import type { FileSafetyEvaluation, FileSafetyPolicyConfig } from "../../../core/contracts/file-safety.contracts.js";
export declare class DeterministicFileSafetyGuard {
    private readonly defaultHome;
    private readonly defaultHardDeniedPaths;
    private readonly defaultHardDeniedPrefixes;
    private readonly defaultApprovalPaths;
    private readonly defaultSshConfigPath;
    constructor(home?: string);
    /**
     * Normalizes an arbitrary path string safely.
     */
    normalizePath(targetPath: string, cwd?: string): string;
    private buildHardDeniedWritePaths;
    private buildHardDeniedWritePrefixes;
    private buildApprovalRequiredPaths;
    getHardDeniedWritePaths(home?: string): Set<string>;
    getHardDeniedWritePrefixes(home?: string): string[];
    getApprovalRequiredPaths(home?: string): Set<string>;
    /**
     * Identifies if a file pattern matches sensitive secrets (read/write caution).
     */
    isSensitiveSecretFile(targetPath: string): boolean;
    /**
     * Evaluates if a write mutation is safe, hard-denied, or requires approval.
     */
    evaluateWrite(targetPath: string, config: FileSafetyPolicyConfig, cwd?: string, home?: string): FileSafetyEvaluation;
    /**
     * Evaluates if a read operation is accessing a sensitive credential store.
     */
    evaluateRead(targetPath: string, cwd?: string, home?: string): FileSafetyEvaluation;
}
