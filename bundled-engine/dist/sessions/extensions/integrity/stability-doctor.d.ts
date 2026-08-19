import type { Eyes } from "../../../tooling/base/eyes.js";
import { BroccoliSystemInvariantEngine } from "./broccolidb-system-invariant.js";
import { BroccoliRetentionCleanupService } from "./broccolidb-retention-cleanup.js";
export interface EnvironmentLease {
    fingerprint: string;
    timestamp: number;
    isValid: boolean;
    hostname: string;
    platform: string;
    arch: string;
    nodeVersion: string;
}
export interface EnvironmentIntegrityReport {
    cwd: string;
    lease: EnvironmentLease;
    canWrite: boolean;
    hasNodeModules: boolean;
    detectedProjectTypes: string[];
    anomalies: string[];
    healedAnomalies: string[];
    integrityScore: number;
}
/**
 * StabilityDoctor & Environment Integrity Gatekeeper.
 * Absorbed from packages/codemarie/src/core/integrity (Pass 12 / ADR-012).
 *
 * Implements machine-anchored environmental lease validation, system write-access auditing,
 * and automated forensic self-healing.
 */
export declare class StabilityDoctor {
    private activeLease;
    private readonly LEASE_DURATION_MS;
    readonly invariantEngine: BroccoliSystemInvariantEngine;
    readonly cleanupService: BroccoliRetentionCleanupService;
    constructor(workspaceRoot?: string);
    /**
     * Calculates a machine-anchored SHA-256 fingerprint of the execution environment.
     */
    getFingerprint(cwd: string): string;
    /**
     * Audits workspace environment integrity and executes forensic self-healing.
     */
    auditEnvironment(cwd: string, eyes?: Eyes): Promise<EnvironmentIntegrityReport>;
}
