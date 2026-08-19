/**
 * [LAYER: SESSIONS EXTENSION]
 * broccolidb-relations.ts
 *
 * Declarative Relational Topologies & Foreign Key Cascade Engine (Phase 73 / ADR-122).
 *
 * Implements belongsTo, hasMany, and hasOne relations across BroccoliDbTable instances,
 * sub-microsecond indexed join query resolution, and referential integrity cascades
 * (CASCADE, SET_NULL, RESTRICT) with zero external C++ dependencies.
 */
import type { DbJoinedRecord, DbJoinOptions, DbRelationDefinition, IDbTable } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliRelationEngine {
    private readonly relations;
    /**
     * Registers a relational link definition on a table.
     */
    defineRelation(relation: DbRelationDefinition): void;
    getRelation(name: string): DbRelationDefinition | undefined;
    listRelations(): readonly DbRelationDefinition[];
    /**
     * Executes a nested relational join between the parent records and target table.
     */
    executeJoin<T extends Record<string, unknown> = Record<string, unknown>, R extends Record<string, unknown> = Record<string, unknown>>(parentRecords: readonly T[], options: DbJoinOptions, tableResolver: (tableName: string) => IDbTable<R> | undefined): readonly DbJoinedRecord<T, R>[];
    /**
     * Enforces referential integrity cascades when a parent record is deleted.
     */
    handleParentDelete(parentId: string, tableResolver: (tableName: string) => IDbTable<Record<string, unknown>> | undefined): void;
    private projectFields;
}
