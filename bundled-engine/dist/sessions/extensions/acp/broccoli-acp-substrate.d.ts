/**
 * broccoli-acp-substrate.ts
 *
 * In-memory Zero-GC Broccolidb substrate for the Agent Client Protocol (ACP) Subsystem (Phase 99 / ADR-129).
 * Manages connected editor sessions, pending multi-file changesets, edit approvals,
 * and O(1) state snapshotting under the AKD-DSO Monolith architecture.
 */
import type { AcpEditApprovalDecision, AcpEditApprovalRequest, AcpMultiFileChangeset, AcpServerConfig, AcpSession, AcpSessionInfo, AcpSessionMode, AcpSubstrateSnapshot, IBroccoliAcpSubstrate } from "../../../core/contracts/acp.contracts.js";
export declare class BroccoliAcpSubstrate implements IBroccoliAcpSubstrate {
    private config;
    private readonly sessions;
    private readonly legacySessions;
    private readonly changesets;
    private readonly pendingApprovals;
    private rpcCallCount;
    private totalChangesetsCreated;
    getConfig(): AcpServerConfig;
    updateConfig(updates: Partial<AcpServerConfig>): AcpServerConfig;
    incrementRpcCallCount(): void;
    getRpcCallCount(): number;
    registerSession(session: AcpSessionInfo): void;
    createSession(sessionId: string, mode?: AcpSessionMode, workspaceRoot?: string, clientName?: string): AcpSessionInfo;
    updateSessionMode(sessionId: string, mode: AcpSessionMode): boolean;
    upsertSession(session: AcpSession): AcpSession;
    getSession(sessionId: string): AcpSessionInfo | undefined;
    getModernSession(sessionId: string): AcpSession | undefined;
    removeSession(sessionId: string): boolean;
    listSessions(): readonly AcpSessionInfo[];
    listModernSessions(): readonly AcpSession[];
    recordEditApproval(approval: AcpEditApprovalRequest): void;
    queueApproval(approval: AcpEditApprovalRequest): void;
    resolveEditApproval(approvalId: string, _decision: AcpEditApprovalDecision): boolean;
    resolveApproval(approvalId: string, decision: AcpEditApprovalDecision): boolean;
    listPendingApprovals(): readonly AcpEditApprovalRequest[];
    upsertChangeset(changeset: AcpMultiFileChangeset): AcpMultiFileChangeset;
    getChangeset(changesetId: string): AcpMultiFileChangeset | undefined;
    listChangesets(): readonly AcpMultiFileChangeset[];
    exportSnapshot(): AcpSubstrateSnapshot;
    importSnapshot(snapshot: AcpSubstrateSnapshot): void;
}
