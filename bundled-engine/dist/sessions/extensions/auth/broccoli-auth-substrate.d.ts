/**
 * broccoli-auth-substrate.ts
 *
 * In-memory zero-GC Broccolidb repository for federated identities, token leases,
 * and OAuth2 PKCE device authorizations (Phase 98 / ADR-052 / Target #69).
 */
import type { AuthProviderId, AuthWorkspaceSnapshot, DeviceAuthorizationPending, IBroccoliAuthSubstrate, IdentityFederationBulkMutationResult, IdentityFederationDslQueryFilter, IdentityFederationGroupBy, IdentityFederationGroupedLane, IdentityFederationHealthAuditReport, IdentityFederationMetricsReport, IdentityFederationSortBy, IdentityFederationSortDirection, TokenLeaseRecord } from "../../../core/contracts/identity-federation.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliAuthSubstrate implements IBroccoliAuthSubstrate {
    private activeLeases;
    private providerToLeaseId;
    private pendingAuths;
    private readonly auditLogs;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private leasesTable?;
    private deviceAuthsTable?;
    private tiersTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordLease(lease: TokenLeaseRecord): void;
    recordTokenLease(lease: TokenLeaseRecord): void;
    getLease(leaseId: string): TokenLeaseRecord | undefined;
    getTokenLease(providerId: AuthProviderId): TokenLeaseRecord | undefined;
    getLeaseByProvider(providerId: AuthProviderId): TokenLeaseRecord | undefined;
    listLeases(): readonly TokenLeaseRecord[];
    getAllLeases(): readonly TokenLeaseRecord[];
    revokeLease(leaseId: string): boolean;
    revokeTokenLease(providerId: AuthProviderId): boolean;
    recordPendingAuth(pending: DeviceAuthorizationPending): void;
    getPendingAuth(deviceCode: string): DeviceAuthorizationPending | undefined;
    removePendingAuth(deviceCode: string): boolean;
    listPendingAuths(): readonly DeviceAuthorizationPending[];
    auditHealth(): IdentityFederationHealthAuditReport;
    getMetrics(): IdentityFederationMetricsReport;
    getGroupedLeases(groupBy?: IdentityFederationGroupBy, sortBy?: IdentityFederationSortBy, direction?: IdentityFederationSortDirection): readonly IdentityFederationGroupedLane[];
    queryLeasesDsl(query: IdentityFederationDslQueryFilter | string): readonly TokenLeaseRecord[];
    private parseDslQuery;
    bulkPurgeLeases(leaseIds: readonly string[]): IdentityFederationBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): AuthWorkspaceSnapshot;
    importSnapshot(snapshot: AuthWorkspaceSnapshot): void;
    private recordAuditRow;
    clear(): void;
}
