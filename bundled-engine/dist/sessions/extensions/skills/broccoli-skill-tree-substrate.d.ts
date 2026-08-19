import type { IBroccoliSkillTreeSubstrate, ISkillTreeParser, SkillBulkMutationResult, SkillDslQueryFilter, SkillGroupBy, SkillGroupedLane, SkillHealthAuditReport, SkillMetricsReport, SkillMutationResult, SkillNodeManifest, SkillNotificationPreferences, SkillSortBy, SkillSortDirection, SkillTreeDag } from "../../../core/contracts/skills.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
import { SkillDesktopNotificationDispatcher } from "../../../tooling/extensions/skills/skill-notification-dispatcher.js";
/**
 * BroccoliSkillTreeSubstrate.
 * Absorbed under ADR-014 (AKD-DSO Osmosis Paradigm).
 *
 * Coordinates in-memory caching, BroccoliDB reactive tables, DAG building,
 * mastery diagnostics, and Change Data Capture for the Evolutionary Skill Tree.
 */
export declare class BroccoliSkillTreeSubstrate implements IBroccoliSkillTreeSubstrate {
    private readonly nodes;
    private readonly mutations;
    private readonly parser;
    private readonly notificationDispatcher;
    private readonly undoStack;
    private readonly redoStack;
    private cachedDag;
    private static readonly MAX_MUTATIONS;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private nodesTable?;
    private mutationsTable?;
    private usagesTable?;
    private notifsTable?;
    constructor(parser?: ISkillTreeParser, dbKernel?: IBroccoliDatabaseKernel, notificationPreferences?: Partial<SkillNotificationPreferences>);
    private initBroccoliDbTables;
    initialize(initialNodes?: readonly SkillNodeManifest[]): void;
    getNode(id: string): SkillNodeManifest | undefined;
    getAllNodes(): readonly SkillNodeManifest[];
    getDag(): SkillTreeDag;
    saveNode(node: SkillNodeManifest): void;
    deleteNode(id: string): boolean;
    recordSkillUsage(id: string, tickIndex: number): void;
    recordMutation(result: SkillMutationResult): void;
    getMutations(skillId?: string, limit?: number): readonly SkillMutationResult[];
    clear(): void;
    getNotificationDispatcher(): SkillDesktopNotificationDispatcher;
    auditSkillHealth(skillId?: string): SkillHealthAuditReport;
    getSkillMetrics(): SkillMetricsReport;
    getGroupedSkills(groupBy?: SkillGroupBy, sortBy?: SkillSortBy, direction?: SkillSortDirection): readonly SkillGroupedLane[];
    parseDslQuery(rawQuery: string): SkillDslQueryFilter;
    querySkillsDsl(dslFilterOrQuery: SkillDslQueryFilter | string): readonly SkillNodeManifest[];
    bulkUpdateSkills(skillIds: readonly string[], updates: Partial<Pick<SkillNodeManifest, "tier" | "lifecycleState" | "pinned" | "category">>): SkillBulkMutationResult;
    private recordUndo;
    undo(): boolean;
    redo(): boolean;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportInteractiveHtmlView(skillId?: string): string;
}
