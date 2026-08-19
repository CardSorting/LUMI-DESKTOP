/**
 * broccoli-arbiter-substrate.ts
 *
 * In-memory zero-GC Broccolidb storage layer for pending approval queues,
 * write-staged artifacts (memory & skills), and security audit ledgers.
 */
import type { ApprovalAuditEntry, ArbiterSessionSnapshot, PendingApprovalRequest, StagedWriteArtifact } from "../../../core/contracts/arbiter.contracts.js";
export declare class BroccoliArbiterSubstrate {
    private readonly pendingRequests;
    private readonly hashIndex;
    private readonly stagedWrites;
    private readonly auditLedger;
    private isEstopped;
    private totalEvaluated;
    private totalApproved;
    private totalDenied;
    private totalEstopped;
    addPendingRequest(request: PendingApprovalRequest): void;
    getPendingRequest(idOrHash: string): PendingApprovalRequest | undefined;
    resolveRequest(idOrHash: string, verdict: string, resolvedBy?: string): PendingApprovalRequest | undefined;
    listPending(): PendingApprovalRequest[];
    addStagedWrite(artifact: StagedWriteArtifact): void;
    getStagedWrite(id: string): StagedWriteArtifact | undefined;
    commitStagedWrite(id: string): StagedWriteArtifact | undefined;
    rejectStagedWrite(id: string): StagedWriteArtifact | undefined;
    listStagedWrites(subsystem?: "memory" | "skills"): StagedWriteArtifact[];
    recordAudit(entry: ApprovalAuditEntry): void;
    getAuditLedger(): readonly ApprovalAuditEntry[];
    setEstop(estopped: boolean): void;
    getIsEstopped(): boolean;
    captureSnapshot(sessionAllowlistHashes?: readonly string[]): ArbiterSessionSnapshot;
    restoreSnapshot(snapshot: ArbiterSessionSnapshot): void;
    clear(): void;
}
