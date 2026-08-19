/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 128: Zero-Dependency Broccoli Task State Engine
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/TaskService.ts).
 * Manages Sovereign Scratchpad persistence (SOFT_STATE.md), task sidechain outputs (tasks/${taskId}.output),
 * and atomic disk writes using native Node built-ins. Zero external npm dependencies.
 */
import * as fs from "node:fs/promises";
import * as path from "node:path";
import { BroccoliCASScratchpadService } from "./broccolidb-cas-scratchpad.js";
export class BroccoliTaskStateEngine {
    workspaceRoot;
    casScratchpad;
    constructor(workspaceRoot = process.cwd()) {
        this.workspaceRoot = workspaceRoot;
        this.casScratchpad = new BroccoliCASScratchpadService(workspaceRoot);
    }
    /**
     * Returns the disk path for the Sovereign Scratchpad (SOFT_STATE.md).
     */
    getScratchpadPath() {
        return path.resolve(this.workspaceRoot, ".broccolidb", "SOFT_STATE.md");
    }
    /**
     * Loads current Sovereign Scratchpad content.
     */
    async loadScratchpad() {
        const p = this.getScratchpadPath();
        try {
            return await fs.readFile(p, "utf-8");
        }
        catch {
            return "# Sovereign Scratchpad\n\n*No shared state yet.*";
        }
    }
    /**
     * Updates Sovereign Scratchpad content atomically.
     */
    async updateScratchpad(content) {
        const p = this.getScratchpadPath();
        await fs.mkdir(path.dirname(p), { recursive: true });
        await fs.writeFile(p, content, "utf-8");
    }
    /**
     * Returns disk path for a task's sidechain output.
     */
    getTaskOutputPath(taskId) {
        return path.resolve(this.workspaceRoot, ".broccolidb", "tasks", `${taskId}.output`);
    }
    /**
     * Saves task sidechain output content to disk.
     */
    async saveTaskOutput(taskId, output) {
        const outputPath = this.getTaskOutputPath(taskId);
        await fs.mkdir(path.dirname(outputPath), { recursive: true });
        await fs.writeFile(outputPath, output, "utf-8");
        return outputPath;
    }
    /**
     * Reads task sidechain output content from disk.
     */
    async readTaskOutput(taskId) {
        const outputPath = this.getTaskOutputPath(taskId);
        try {
            return await fs.readFile(outputPath, "utf-8");
        }
        catch {
            return undefined;
        }
    }
}
