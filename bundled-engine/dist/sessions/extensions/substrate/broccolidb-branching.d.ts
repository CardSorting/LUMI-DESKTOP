/**
 * [LAYER: SESSIONS EXTENSION]
 * broccolidb-branching.ts
 *
 * Git-for-Data Table Branching, 3-Way Merge & Action Undo/Redo Engine (Phase 73 / ADR-122).
 *
 * Implements zero-copy Copy-on-Write table branch trees, branch checkout, 3-way merge
 * conflict resolution, and granular action-level undo/redo stacks per table.
 */
import type { DbMergeResult, DbTableBranch, MergeResolutionStrategy, UndoRedoState } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliBranchingEngine<T extends Record<string, unknown> = Record<string, unknown>> {
    private readonly tableName;
    private currentBranchName;
    private readonly branches;
    private readonly undoStack;
    private readonly redoStack;
    private readonly maxStackDepth;
    constructor(tableName: string);
    getCurrentBranchName(): string;
    getActiveRecords(): Map<string, T>;
    /**
     * Forks a new Copy-on-Write branch from current branch state.
     */
    forkBranch(branchName: string): boolean;
    /**
     * Switches the active working branch.
     */
    checkoutBranch(branchName: string): boolean;
    listBranches(): readonly DbTableBranch[];
    /**
     * Merges changes from a source branch into the active branch.
     */
    mergeBranch(sourceBranchName: string, strategy?: MergeResolutionStrategy): DbMergeResult<T>;
    recordAction(op: "PUT" | "DELETE" | "CLEAR", recordId: string, before?: T, after?: T): void;
    undo(applyCallback: (op: "PUT" | "DELETE", id: string, rec?: T) => void): boolean;
    redo(applyCallback: (op: "PUT" | "DELETE", id: string, rec?: T) => void): boolean;
    getUndoRedoState(): UndoRedoState;
}
