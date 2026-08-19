/**
 * [LAYER: SESSIONS EXTENSION]
 * broccolidb-table.ts
 *
 * Apex-Tier Generic Reactive In-Memory Table with Multi-Modal Indexing,
 * Relational Joins, Aggregation Pipeline, Git-for-Data Branching,
 * Action Undo/Redo, TTL Expiration, Schema Migrations, and Visual Views
 * (Phase 71 / ADR-120, Phase 72 / ADR-121 & Phase 73 / ADR-122).
 *
 * Delivers sub-microsecond (<0.5 µs) hotpath lookups, composite index intersections,
 * sorted range scans, foreign-key cascades, and full time-travel branch isolation.
 */
import type { ColumnStatistics, DbAggregateQuery, DbAggregateResult, DbJoinedRecord, DbJoinOptions, DbMergeResult, DbPutOptions, DbQueryOptions, DbRelationDefinition, DbTableBranch, IDbTable, IFluentQueryBuilder, ITableTransaction, KanbanViewOptions, MergeResolutionStrategy, QueryExecutionPlan, SchemaValidationResult, SpreadsheetViewOptions, TableChangeCallback, TableChangeSubscription, TableDiffViewResult, TableSchemaDescription, TableSchemaVersionDefinition, UndoRedoState, WalOperationType } from "../../../core/contracts/broccolidb.contracts.js";
export type WalHookFn = (op: WalOperationType, table: string, recordId: string, payload?: Record<string, unknown>) => void;
export declare class BroccoliDbTable<T extends Record<string, unknown> = Record<string, unknown>> implements IDbTable<T> {
    readonly name: string;
    private readonly records;
    private readonly walHook?;
    private tableResolver?;
    private readonly equalityIndices;
    private readonly sortedIndices;
    private readonly compositeIndices;
    private readonly prefixIndices;
    private readonly computedColumns;
    private readonly subscriptions;
    private subscriptionSeq;
    private lastModifiedTimestamp;
    private readonly relationEngine;
    private readonly branchingEngine;
    private readonly schemaEngine;
    private readonly ttlTimers;
    constructor(name: string, walHook?: WalHookFn, tableResolver?: (name: string) => IDbTable<Record<string, unknown>> | undefined);
    setTableResolver(resolver: (name: string) => IDbTable<Record<string, unknown>> | undefined): void;
    get currentBranch(): string;
    createIndex(field: keyof T & string): void;
    createSortedIndex(field: keyof T & string): void;
    createCompositeIndex(fields: readonly (keyof T & string)[]): void;
    createPrefixIndex(field: keyof T & string): void;
    defineRelation(relation: DbRelationDefinition): void;
    join(options: DbJoinOptions): readonly DbJoinedRecord<T>[];
    aggregate(query: DbAggregateQuery): DbAggregateResult;
    forkBranch(branchName: string): boolean;
    checkoutBranch(branchName: string): boolean;
    listBranches(): readonly DbTableBranch[];
    mergeBranch(branchName: string, strategy?: MergeResolutionStrategy): DbMergeResult<T>;
    undo(): boolean;
    redo(): boolean;
    getUndoRedoState(): UndoRedoState;
    setSchema(schema: TableSchemaVersionDefinition<T>): void;
    validateRecord(record: T): SchemaValidationResult;
    renderSpreadsheet(options?: SpreadsheetViewOptions): string;
    renderKanban(options: KanbanViewOptions): string;
    renderDiff(otherSnapshot: Map<string, T>): TableDiffViewResult;
    addComputedColumn(name: string, computeFn: (record: T) => unknown): void;
    get(id: string): T | undefined;
    getAll(): readonly T[];
    put(id: string, record: T, options?: DbPutOptions): T;
    delete(id: string): boolean;
    count(): number;
    clear(): void;
    bulkPut(records: readonly {
        readonly id: string;
        readonly record: T;
        readonly options?: DbPutOptions;
    }[]): readonly T[];
    bulkDelete(ids: readonly string[]): number;
    subscribe(callback: TableChangeCallback<T>, filter?: (record: T) => boolean): TableChangeSubscription;
    private emitChangeEvent;
    transaction<R>(fn: (tx: ITableTransaction<T>) => R): R;
    query(options?: DbQueryOptions): readonly T[];
    explain(options?: DbQueryOptions): QueryExecutionPlan;
    private planQuery;
    private evaluateWhere;
    select(): IFluentQueryBuilder<T>;
    describe(): TableSchemaDescription;
    columnStats(columnName: keyof T & string): ColumnStatistics;
    createSnapshot(): Map<string, T>;
    restoreSnapshot(snapshot: Map<string, T>): void;
    putInternal(id: string, record: T): void;
    private putInternalReturn;
    deleteInternal(id: string): boolean;
    private addToIndices;
    private removeFromIndices;
    private resolveFieldValue;
    private cloneRecordWithComputed;
    private buildCompositeKey;
    private normalizeSortableValue;
    private insertSortedIndexEntry;
    private removeSortedIndexEntry;
    private scanSortedIndexRange;
    private indexPrefixes;
    private unindexPrefixes;
}
