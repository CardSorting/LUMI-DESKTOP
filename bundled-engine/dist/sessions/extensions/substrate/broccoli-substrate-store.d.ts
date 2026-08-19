/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 118: Zero-Dependency Broccoli Substrate Store
 *
 * Upgraded in Phase 71 / ADR-120 to seamlessly integrate with the Deterministic
 * Hybrid In-Memory + Handrolled BroccoliDB Kernel while preserving 100% backwards compatibility.
 * Zero external dependencies.
 */
import type { BroccoliDatabaseKernel } from "./broccolidb-kernel.js";
export interface SubstrateEntity {
    id: string;
    table: string;
    data: Record<string, unknown>;
    createdAt: number;
    updatedAt: number;
}
export interface SubstrateQueryFilter {
    table: string;
    where?: Record<string, unknown>;
    limit?: number;
}
export interface SubstrateTransactionCheckpoint {
    checkpointId: string;
    timestamp: number;
    entityCount: number;
}
/**
 * Zero-dependency operational substrate store.
 */
export declare class BroccoliSubstrateStore {
    private readonly entities;
    private readonly checkpoints;
    private readonly dbPath?;
    private readonly kernel?;
    constructor(dbPathOrKernel?: string | BroccoliDatabaseKernel);
    /**
     * Returns the underlying hybrid database kernel if attached.
     */
    getKernel(): BroccoliDatabaseKernel | undefined;
    /**
     * Inserts or updates an entity record in the substrate store.
     */
    putEntity(table: string, id: string, data: Record<string, unknown>): SubstrateEntity;
    /**
     * Retrieves an entity record by table and ID.
     */
    getEntity(table: string, id: string): SubstrateEntity | undefined;
    /**
     * Queries entities matching table and filter constraints.
     */
    query(filter: SubstrateQueryFilter): SubstrateEntity[];
    /**
     * Deletes an entity record from the store.
     */
    deleteEntity(table: string, id: string): boolean;
    /**
     * Creates an atomic transaction checkpoint for rollback safety.
     */
    createCheckpoint(): SubstrateTransactionCheckpoint;
    /**
     * Rolls back store state to a previously saved checkpoint.
     */
    rollbackToCheckpoint(checkpointId: string): boolean;
    /**
     * Saves store state to disk as JSON if dbPath was provided.
     */
    persistToDisk(): Promise<void>;
    /**
     * Loads store state from JSON disk snapshot.
     */
    loadFromDisk(): Promise<void>;
    /**
     * Returns store entity metrics.
     */
    getMetrics(): {
        totalEntities: number;
        checkpointCount: number;
    };
}
