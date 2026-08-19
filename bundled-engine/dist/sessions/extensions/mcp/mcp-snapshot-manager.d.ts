/**
 * mcp-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rewind for the MCP client substrate.
 */
import type { McpSessionSnapshot } from "../../../core/contracts/mcp-client.contracts.js";
import { BroccoliMcpSubstrate } from "./broccoli-mcp-substrate.js";
export interface McpSnapshotFrame {
    readonly frameId: number;
    readonly timestamp: number;
    readonly snapshot: McpSessionSnapshot;
}
export declare class McpSnapshotManager {
    private readonly history;
    private readonly substrate;
    private readonly maxFrames;
    constructor(substrate: BroccoliMcpSubstrate, maxFrames?: number);
    /**
     * Captures an atomic snapshot frame of current MCP client state.
     */
    captureFrame(frameId: number): McpSnapshotFrame;
    /**
     * Rewinds MCP substrate state to a designated historical frame ID in sub-millisecond O(1) time.
     */
    rewindToFrame(frameId: number): boolean;
    /**
     * Returns snapshot frame count.
     */
    getHistorySize(): number;
    /**
     * Gets latest recorded frame.
     */
    getLatestFrame(): McpSnapshotFrame | undefined;
    /**
     * Clears historical frames.
     */
    clear(): void;
}
