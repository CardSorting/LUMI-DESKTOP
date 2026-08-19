import type { AcpEditApprovalDecision, AcpEditApprovalRequest, AcpPermissionLevel, IAcpPermissionGate, IBroccoliAcpSubstrate } from "../../../core/contracts/acp.contracts.js";
/**
 * Deterministic ACP Permission Gate.
 *
 * Enforces file safety policies, sensitive path protection, and interactive
 * edit approval queues for IDE client connections.
 */
export declare class AcpPermissionGate implements IAcpPermissionGate {
    private readonly substrate;
    private readonly pendingResolvers;
    private static readonly HARD_DENY_PATTERNS;
    private static readonly SENSITIVE_ASK_PATTERNS;
    constructor(substrate: IBroccoliAcpSubstrate);
    checkPathPermission(filePath: string): AcpPermissionLevel;
    requestEditApproval(req: Omit<AcpEditApprovalRequest, "approvalId" | "timestamp">): Promise<AcpEditApprovalDecision>;
    submitApprovalDecision(decision: AcpEditApprovalDecision): boolean;
    resolveApproval(decision: AcpEditApprovalDecision): boolean;
    listPendingApprovals(): readonly AcpEditApprovalRequest[];
}
