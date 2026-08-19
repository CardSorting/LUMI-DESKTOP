/**
 * broccoli-profile-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for isolated profile environments, session bindings,
 * persona memory stores, telemetry tracking, and zero-GC state transitions (Target #76 / ADR-119).
 */
import type { IBroccoliProfileSubstrate, ProfileBulkMutationResult, ProfileCloneOptions, ProfileDescriptor, ProfileDslQueryFilter, ProfileGroupBy, ProfileGroupedLane, ProfileHealthAuditReport, ProfileMetricsReport, ProfileMutation, ProfileQueryFilter, ProfileSortBy, ProfileSortDirection, ProfileWorkspaceSnapshot } from "../../../core/contracts/profile.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export interface ProfileTransitionRecord {
    readonly sessionId: string;
    readonly fromProfile: string;
    readonly toProfile: string;
    readonly timestampMs: number;
}
export declare class BroccoliProfileSubstrate implements IBroccoliProfileSubstrate {
    private profiles;
    private sessionBindings;
    private activeDefaultProfileId;
    private transitionHistory;
    private auditLogs;
    private static readonly MAX_HISTORY;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private profilesTable?;
    private bindingsTable?;
    private transitionsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private initDefaultProfile;
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    createProfile(profile: ProfileDescriptor): boolean;
    getProfile(profileId: string): ProfileDescriptor | undefined;
    listProfiles(filter?: ProfileQueryFilter): readonly ProfileDescriptor[];
    updateProfile(profileId: string, mutation: ProfileMutation): ProfileDescriptor | undefined;
    deleteProfile(profileId: string): boolean;
    cloneProfile(sourceProfileId: string, targetProfileId: string, options?: ProfileCloneOptions): ProfileDescriptor | undefined;
    bindSession(sessionId: string, profileId: string): boolean;
    unbindSession(sessionId: string): boolean;
    getProfileForSession(sessionId: string): ProfileDescriptor;
    getActiveDefaultProfile(): ProfileDescriptor;
    setActiveDefaultProfile(profileId: string): boolean;
    resolveProfileOrFuzzy(query: string): {
        profile?: ProfileDescriptor;
        isFuzzyMatch: boolean;
    };
    getSessionProfile(sessionId: string): ProfileDescriptor;
    getDefaultProfile(): ProfileDescriptor;
    bindSessionProfile(sessionId: string, profileId: string): boolean;
    queryProfiles(query?: ProfileQueryFilter | string): readonly ProfileDescriptor[];
    toggleFavorite(profileId: string): boolean;
    restoreProfile(profileId: string): ProfileDescriptor | undefined;
    auditHealth(): ProfileHealthAuditReport;
    getMetrics(): ProfileMetricsReport;
    getGroupedProfiles(groupBy?: ProfileGroupBy, sortBy?: ProfileSortBy, direction?: ProfileSortDirection): readonly ProfileGroupedLane[];
    queryProfilesDsl(query: ProfileDslQueryFilter | string): readonly ProfileDescriptor[];
    private parseDslQuery;
    bulkPurgeProfiles(profileIds: readonly string[]): ProfileBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): ProfileWorkspaceSnapshot;
    importSnapshot(snapshot: ProfileWorkspaceSnapshot): void;
    recordAudit(profileId: string, action: string, operator: string, details: string): void;
    clear(): void;
}
