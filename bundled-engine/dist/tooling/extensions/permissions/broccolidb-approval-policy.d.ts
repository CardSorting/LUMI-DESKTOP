/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 142: Zero-Dependency Broccoli Approval Policy Engine
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/orchestration/ApprovalPolicyEngine.ts).
 * Evaluates mutation plans against risk levels (low, medium, high) and approval policies
 * (readonly, production_locked, human_approval_required, ci_gate_only, autonomous_safe). Zero external npm dependencies.
 */
export type ApprovalPolicy = "readonly" | "production_locked" | "human_approval_required" | "ci_gate_only" | "autonomous_safe";
export type RepairRiskLevel = "low" | "medium" | "high";
export interface PolicyDecision {
    allowed: boolean;
    policy: ApprovalPolicy;
    reasons: string[];
    requiredApprovals: string[];
}
export declare class PolicyBlockedError extends Error {
    readonly decision: PolicyDecision;
    constructor(message: string, decision: PolicyDecision);
}
import { BroccoliAxiomVerifier } from "./broccolidb-axiom-verifier.js";
export declare class BroccoliApprovalPolicyEngine {
    private readonly RISK_ORDER;
    readonly axiomVerifier: BroccoliAxiomVerifier;
    /**
     * Returns required policy level for an estimated risk.
     */
    requiredPolicyForRisk(risk: RepairRiskLevel): ApprovalPolicy[];
    /**
     * Evaluates if a mutation plan is allowed under a target approval policy.
     */
    evaluate(plan: {
        estimatedRisk: RepairRiskLevel;
        requiredApprovals: string[];
        requiredVerificationCommands: string[];
    }, policy: ApprovalPolicy, approvedBy?: string): PolicyDecision;
    /**
     * Asserts that a mutation plan is allowed, throwing PolicyBlockedError if blocked.
     */
    assertAllowed(plan: {
        estimatedRisk: RepairRiskLevel;
        requiredApprovals: string[];
        requiredVerificationCommands: string[];
    }, policy: ApprovalPolicy, approvedBy?: string): PolicyDecision;
}
