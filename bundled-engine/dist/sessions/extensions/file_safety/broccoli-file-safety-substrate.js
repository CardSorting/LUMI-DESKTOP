/**
 * broccoli-file-safety-substrate.ts
 *
 * In-memory Broccolidb repository storing file safety rules, safe root policies,
 * custom denied paths, audit logs, and evaluation metrics (Phase 126 / ADR-102 / Target #59).
 */
import { DEFAULT_FILE_SAFETY_CONFIG } from "../../../core/contracts/file-safety.contracts.js";
export class BroccoliFileSafetySubstrate {
    config = { ...DEFAULT_FILE_SAFETY_CONFIG };
    totalEvaluations = 0;
    writesAllowed = 0;
    writesDenied = 0;
    readsEvaluated = 0;
    approvalsRequired = 0;
    setConfig(config) {
        this.config = {
            ...this.config,
            ...config,
            safeRoots: config.safeRoots ? [...config.safeRoots] : this.config.safeRoots,
            customDeniedPaths: config.customDeniedPaths ? [...config.customDeniedPaths] : this.config.customDeniedPaths,
            customDeniedPrefixes: config.customDeniedPrefixes ? [...config.customDeniedPrefixes] : this.config.customDeniedPrefixes,
        };
    }
    getConfig() {
        return {
            ...this.config,
            safeRoots: [...this.config.safeRoots],
            customDeniedPaths: [...this.config.customDeniedPaths],
            customDeniedPrefixes: [...this.config.customDeniedPrefixes],
        };
    }
    addSafeRoot(rootPath) {
        if (rootPath && !this.config.safeRoots.includes(rootPath)) {
            this.config.safeRoots.push(rootPath);
        }
    }
    addCustomDeniedPath(path) {
        if (path && !this.config.customDeniedPaths.includes(path)) {
            this.config.customDeniedPaths.push(path);
        }
    }
    addCustomDeniedPrefix(prefix) {
        if (prefix && !this.config.customDeniedPrefixes.includes(prefix)) {
            this.config.customDeniedPrefixes.push(prefix);
        }
    }
    recordEvaluation(isWrite, allowed, requiresApproval) {
        this.totalEvaluations++;
        if (isWrite) {
            if (allowed) {
                this.writesAllowed++;
            }
            else {
                this.writesDenied++;
            }
        }
        else {
            this.readsEvaluated++;
        }
        if (requiresApproval) {
            this.approvalsRequired++;
        }
    }
    getMetrics() {
        return {
            totalEvaluations: this.totalEvaluations,
            writesAllowed: this.writesAllowed,
            writesDenied: this.writesDenied,
            readsEvaluated: this.readsEvaluated,
            approvalsRequired: this.approvalsRequired,
        };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            config: this.getConfig(),
            metrics: this.getMetrics(),
        };
    }
    restoreSnapshot(snapshot) {
        this.config = {
            ...snapshot.config,
            safeRoots: [...snapshot.config.safeRoots],
            customDeniedPaths: [...snapshot.config.customDeniedPaths],
            customDeniedPrefixes: [...snapshot.config.customDeniedPrefixes],
        };
        this.totalEvaluations = snapshot.metrics.totalEvaluations;
        this.writesAllowed = snapshot.metrics.writesAllowed;
        this.writesDenied = snapshot.metrics.writesDenied;
        this.readsEvaluated = snapshot.metrics.readsEvaluated;
        this.approvalsRequired = snapshot.metrics.approvalsRequired;
    }
    clear() {
        this.config = { ...DEFAULT_FILE_SAFETY_CONFIG };
        this.totalEvaluations = 0;
        this.writesAllowed = 0;
        this.writesDenied = 0;
        this.readsEvaluated = 0;
        this.approvalsRequired = 0;
    }
}
