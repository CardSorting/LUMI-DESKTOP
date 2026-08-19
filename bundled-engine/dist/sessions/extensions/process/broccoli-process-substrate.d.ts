/**
 * broccoli-process-substrate.ts
 *
 * In-memory zero-GC Broccolidb storage layer for background process handles,
 * PID tables, output ring buffers, and lifecycle metrics.
 */
import type { ProcessHandleDescriptor, ProcessSessionSnapshot, ProcessWatchMatch } from "../../../core/contracts/process.contracts.js";
import { ProcessOutputRingBuffer } from "../../../tooling/extensions/process/process-output-ring-buffer.js";
export declare class BroccoliProcessSubstrate {
    private readonly activeProcesses;
    private readonly historyProcesses;
    private readonly buffers;
    private readonly taskIndex;
    private totalSpawned;
    private totalCompleted;
    private totalFailed;
    private totalKilled;
    /**
     * Registers a newly spawned process descriptor and its output buffer.
     */
    registerProcess(descriptor: ProcessHandleDescriptor, bufferCapacity?: number): void;
    /**
     * Updates an existing process descriptor.
     */
    updateProcess(id: string, updates: Partial<ProcessHandleDescriptor>): ProcessHandleDescriptor | undefined;
    getProcess(idOrTaskId: string): ProcessHandleDescriptor | undefined;
    getBuffer(id: string): ProcessOutputRingBuffer | undefined;
    recordWatchMatch(id: string, match: ProcessWatchMatch): void;
    incrementStrike(id: string): number;
    listActive(): ProcessHandleDescriptor[];
    listHistory(): ProcessHandleDescriptor[];
    listAll(): ProcessHandleDescriptor[];
    /**
     * Captures an immutable binary snapshot of current substrate state.
     */
    captureSnapshot(): ProcessSessionSnapshot;
    /**
     * Restores substrate state from a snapshot.
     */
    restoreSnapshot(snapshot: ProcessSessionSnapshot): void;
    clear(): void;
}
