/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 161: Zero-Dependency Broccoli Plan Mode Enforcer
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/PlanModeEnforcer.ts.
 * Enforces strategic architectural drafting workflows, validating scratchpad templates,
 * Triad Audits (Architect, Critic, SRE), and sovereign bypass markers. Zero external npm dependencies.
 */
import { BroccoliIntegrityProtocol } from "../../../tooling/extensions/permissions/broccolidb-integrity-protocol.js";
import { BroccoliStabilityForensics } from "../../../tooling/extensions/permissions/broccolidb-stability-forensics.js";
import { BroccoliSimulationEngine } from "../../../tooling/extensions/permissions/broccolidb-simulation-engine.js";
export interface PlanReviewResult {
    allowed: boolean;
    reason?: string;
    isSovereignBypass: boolean;
    hasTriadAudit: boolean;
}
export declare class BroccoliPlanModeEnforcer {
    private readonly scratchpadPath;
    readonly integrityProtocol: BroccoliIntegrityProtocol;
    readonly forensics: BroccoliStabilityForensics;
    readonly simulation: BroccoliSimulationEngine;
    constructor(workspaceRoot?: string);
    /**
     * Reads scratchpad file content safely.
     */
    private readScratchpad;
    /**
     * Evaluates strategic review compliance before entering plan mode execution.
     */
    enforceStrategicReview(): Promise<PlanReviewResult>;
}
