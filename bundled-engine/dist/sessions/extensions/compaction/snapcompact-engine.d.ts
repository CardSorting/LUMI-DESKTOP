import type { SessionMessage } from "../../../core/contracts/session.contracts.js";
export interface SnapcompactFrame {
    frameIndex: number;
    lineCount: number;
    byteSize: number;
    compressedText: string;
}
export interface SnapcompactResult {
    originalMessageCount: number;
    compactedFrameCount: number;
    compressionRatio: number;
    summaryText: string;
    frames: SnapcompactFrame[];
}
/**
 * Snapcompact Engine.
 * Absorbed from packages/snapcompact (Pass 15 / ADR-012).
 *
 * Implements dense conversation history bitmap compaction, line number preservation,
 * and deterministic token history compression without requiring extra LLM calls.
 */
export declare class SnapcompactEngine {
    private readonly maxFrameLines;
    compactMessages(messages: readonly SessionMessage[]): SnapcompactResult;
}
