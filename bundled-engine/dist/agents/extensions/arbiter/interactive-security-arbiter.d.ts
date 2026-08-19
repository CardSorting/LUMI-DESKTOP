/**
 * interactive-security-arbiter.ts
 *
 * Master Security Arbiter & Human-in-the-Loop Authorizer.
 * Coordinates multi-tier risk evaluation, SHA-256 allowlist ledgers,
 * interactive prompting callbacks, write-staging reviews, and emergency E-Stop.
 */
import type { ApprovalActionType, ApprovalVerdict, ArbiterOptions, PendingApprovalRequest, RiskAssessmentResult, StagedWriteArtifact } from "../../../core/contracts/arbiter.contracts.js";
import { BroccoliArbiterSubstrate } from "../../../sessions/extensions/arbiter/broccoli-arbiter-substrate.js";
import { ApprovalHashLedger } from "../../../tooling/extensions/arbiter/approval-hash-ledger.js";
import { SecurityRiskClassifier } from "../../../tooling/extensions/arbiter/security-risk-classifier.js";
export declare class InteractiveSecurityArbiter {
    private readonly substrate;
    private readonly ledger;
    private readonly classifier;
    private readonly options;
    constructor(substrate: BroccoliArbiterSubstrate, ledger: ApprovalHashLedger, classifier: SecurityRiskClassifier, options?: ArbiterOptions);
    /**
     * Primary entry point: Evaluates an action, checks allowlists, and requests approval if required.
     */
    evaluateAndAuthorize(actionType: ApprovalActionType, target: string, metadata?: Record<string, unknown>): Promise<{
        readonly authorized: boolean;
        readonly verdict: ApprovalVerdict;
        readonly riskAssessment: RiskAssessmentResult;
        readonly commandHash: string;
        readonly requestId?: string;
    }>;
    /**
     * Resolves a pending approval request.
     */
    resolveApproval(idOrHash: string, verdict: ApprovalVerdict, resolvedBy?: string): PendingApprovalRequest | undefined;
    /**
     * Stages a memory or skill write for out-of-band human review.
     */
    stageWrite(subsystem: "memory" | "skills", targetPath: string, content: string, diff?: string): StagedWriteArtifact;
    commitStagedWrite(id: string): StagedWriteArtifact | undefined;
    rejectStagedWrite(id: string): StagedWriteArtifact | undefined;
    /**
     * Triggers emergency stop killswitch.
     */
    triggerEstop(): void;
    /**
     * Clears emergency stop killswitch.
     */
    clearEstop(): void;
    isEstopped(): boolean;
}
