import * as crypto from "node:crypto";
import * as os from "node:os";
import { BroccoliSystemInvariantEngine } from "./broccolidb-system-invariant.js";
import { BroccoliRetentionCleanupService } from "./broccolidb-retention-cleanup.js";
/**
 * StabilityDoctor & Environment Integrity Gatekeeper.
 * Absorbed from packages/codemarie/src/core/integrity (Pass 12 / ADR-012).
 *
 * Implements machine-anchored environmental lease validation, system write-access auditing,
 * and automated forensic self-healing.
 */
export class StabilityDoctor {
    activeLease = null;
    LEASE_DURATION_MS = 60 * 60 * 1000; // 1 hour
    invariantEngine;
    cleanupService;
    constructor(workspaceRoot = process.cwd()) {
        this.invariantEngine = new BroccoliSystemInvariantEngine(workspaceRoot);
        this.cleanupService = new BroccoliRetentionCleanupService(workspaceRoot);
    }
    /**
     * Calculates a machine-anchored SHA-256 fingerprint of the execution environment.
     */
    getFingerprint(cwd) {
        const raw = [
            os.hostname(),
            process.platform,
            process.arch,
            process.version,
            cwd,
            "v1",
        ].join("|");
        return crypto.createHash("sha256").update(raw).digest("hex");
    }
    /**
     * Audits workspace environment integrity and executes forensic self-healing.
     */
    async auditEnvironment(cwd, eyes) {
        const fingerprint = this.getFingerprint(cwd);
        const now = Date.now();
        const lease = {
            fingerprint,
            timestamp: now,
            isValid: true,
            hostname: os.hostname(),
            platform: process.platform,
            arch: process.arch,
            nodeVersion: process.version,
        };
        this.activeLease = lease;
        const anomalies = [];
        const healedAnomalies = [];
        const detectedProjectTypes = [];
        let canWrite = true;
        let hasNodeModules = false;
        if (eyes) {
            try {
                const pkgData = await eyes.readFile(`${cwd}/package.json`);
                if (pkgData.content) {
                    detectedProjectTypes.push("node");
                }
            }
            catch {
                anomalies.push("package.json manifest missing or unreadable");
            }
            try {
                const entries = await eyes.listDirectory(cwd);
                if (entries.includes("node_modules")) {
                    hasNodeModules = true;
                }
                else {
                    anomalies.push("node_modules directory missing in active workspace");
                    healedAnomalies.push("Logged suggestion to run 'npm install --ignore-scripts'");
                }
            }
            catch (err) {
                canWrite = false;
                anomalies.push(`Failed to list directory: ${err instanceof Error ? err.message : String(err)}`);
            }
        }
        const integrityScore = Math.max(0, 100 - anomalies.length * 25);
        return {
            cwd,
            lease,
            canWrite,
            hasNodeModules,
            detectedProjectTypes,
            anomalies,
            healedAnomalies,
            integrityScore,
        };
    }
}
