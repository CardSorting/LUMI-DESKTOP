/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 128: Zero-Dependency Broccoli Task State Engine
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/TaskService.ts).
 * Manages Sovereign Scratchpad persistence (SOFT_STATE.md), task sidechain outputs (tasks/${taskId}.output),
 * and atomic disk writes using native Node built-ins. Zero external npm dependencies.
 */
import { BroccoliCASScratchpadService } from "./broccolidb-cas-scratchpad.js";
export declare class BroccoliTaskStateEngine {
    private readonly workspaceRoot;
    readonly casScratchpad: BroccoliCASScratchpadService;
    constructor(workspaceRoot?: string);
    /**
     * Returns the disk path for the Sovereign Scratchpad (SOFT_STATE.md).
     */
    getScratchpadPath(): string;
    /**
     * Loads current Sovereign Scratchpad content.
     */
    loadScratchpad(): Promise<string>;
    /**
     * Updates Sovereign Scratchpad content atomically.
     */
    updateScratchpad(content: string): Promise<void>;
    /**
     * Returns disk path for a task's sidechain output.
     */
    getTaskOutputPath(taskId: string): string;
    /**
     * Saves task sidechain output content to disk.
     */
    saveTaskOutput(taskId: string, output: string): Promise<string>;
    /**
     * Reads task sidechain output content from disk.
     */
    readTaskOutput(taskId: string): Promise<string | undefined>;
}
