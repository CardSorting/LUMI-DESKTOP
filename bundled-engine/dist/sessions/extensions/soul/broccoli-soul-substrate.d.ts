import type { IBroccoliSoulSubstrate, SoulArchetype, SoulAxiom, SoulBulkMutationResult, SoulDslQueryFilter, SoulGroupBy, SoulGroupedLane, SoulHealthAuditReport, SoulManifest, SoulMetricsReport, SoulMutationResult, SoulSortBy, SoulSortDirection, SoulStyleRules, SoulTrait } from "../../../core/contracts/soul.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
import { DeterministicSoulParser } from "../../../tooling/extensions/soul/deterministic-soul-parser.js";
/**
 * BroccoliSoulSubstrate.
 * Absorbed under ADR-014 (AKD-DSO Osmosis Paradigm) & SOUL-001.
 *
 * Coordinates zero-GC in-memory persona caches, typed BroccoliDB persistence tables,
 * dynamic trait tuning, axiom protection invariants, and persona alignment diagnostics.
 */
export declare class BroccoliSoulSubstrate implements IBroccoliSoulSubstrate {
    private readonly parser;
    private readonly profileStore;
    private readonly mutationHistory;
    private readonly undoStack;
    private readonly redoStack;
    private activeProfileId;
    private currentTick;
    private static readonly MAX_MUTATION_HISTORY;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private manifestsTable?;
    private traitsTable?;
    private axiomsTable?;
    private mutationsTable?;
    constructor(parser?: DeterministicSoulParser, dbKernel?: IBroccoliDatabaseKernel);
    private initBroccoliDbTables;
    getCurrentTick(): number;
    advanceTick(delta?: number): number;
    getActiveProfileId(): string;
    setActiveProfileId(profileId: string): void;
    initialize(initialManifest?: SoulManifest): void;
    getActiveManifest(): SoulManifest;
    getManifest(profileId?: string): SoulManifest;
    setActiveManifest(manifest: SoulManifest, profileId?: string): void;
    saveManifest(manifest: SoulManifest, profileId?: string): void;
    getAllProfiles(): readonly string[];
    tuneTrait(traitId: string, deltaOrTarget: number, isDelta?: boolean, profileId?: string): SoulMutationResult;
    switchArchetype(targetArchetype: SoulArchetype, rationale?: string, profileId?: string): SoulMutationResult;
    appendAxiom(axiom: SoulAxiom, profileId?: string): SoulMutationResult;
    patchStyle(styleUpdates: Partial<SoulStyleRules>, profileId?: string): SoulMutationResult;
    auditSoulHealth(profileId?: string): SoulHealthAuditReport;
    getSoulMetrics(profileId?: string): SoulMetricsReport;
    getGroupedTraits(groupBy?: SoulGroupBy, sortBy?: SoulSortBy, direction?: SoulSortDirection, profileId?: string): readonly SoulGroupedLane[];
    parseDslQuery(rawQuery: string): SoulDslQueryFilter;
    queryTraitsDsl(query: SoulDslQueryFilter | string, profileId?: string): readonly SoulTrait[];
    bulkTuneTraits(traitIds: readonly string[], delta: number, profileId?: string): SoulBulkMutationResult;
    private recordUndo;
    undo(profileId?: string): boolean;
    redo(profileId?: string): boolean;
    private recordMutation;
    getMutations(limit?: number): readonly SoulMutationResult[];
    clear(): void;
    exportMarkdownReport(profileId?: string): string;
    exportCsvReport(profileId?: string): string;
    exportInteractiveHtmlView(profileId?: string): string;
}
