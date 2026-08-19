/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 113: Native Mutation Transaction Substrate
 *
 * Provides workspace boundary safety verification (isPathInWorkspace), SHA-256
 * normalized content hashing, atomic staging writes, and mutation transaction rollback buffers.
 */
import { BroccoliRollbackCoordinator } from "./broccolidb-rollback-coordinator.js";
export interface MutationTransaction {
    id: string;
    filePath: string;
    previousContent: string | null;
    previousHash: string;
    newContent: string;
    newHash: string;
    timestamp: number;
    committed: boolean;
}
export interface MutationResult {
    ok: boolean;
    transactionId?: string;
    error?: string;
    bytesWritten?: number;
}
/**
 * Ensures file mutations are safely bounded within workspace path boundaries.
 */
export declare function isPathInWorkspace(workspace: string, targetPath: string): Promise<boolean>;
/**
 * Computes normalized SHA-256 content hashes (line-ending invariant).
 */
export declare function getNormalizedHash(content: string): string;
/**
 * Manages atomic mutations and transaction rollback buffers.
 */
export declare class NativeMutationTransactionSubstrate {
    private readonly transactions;
    private readonly workspaceCwd;
    readonly rollbackCoordinator: BroccoliRollbackCoordinator;
    constructor(workspaceCwd?: string);
    /**
     * Executes an atomic mutation on a file path within workspace boundaries.
     */
    executeMutation(filePath: string, newContent: string): Promise<MutationResult>;
    /**
     * Rolls back a completed mutation transaction to its previous content state.
     */
    rollbackTransaction(transactionId: string): Promise<boolean>;
    /**
     * Returns active transaction count.
     */
    getTransactionCount(): number;
}
