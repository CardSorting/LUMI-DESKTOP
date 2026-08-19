/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 191: Zero-Dependency Broccoli Command Output Buffer
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/integrations/terminal/CommandOrchestrator.ts buffering logic.
 * Bounded terminal output chunking (appendChunk), head/tail summary line retention (SUMMARY_LINES_TO_KEEP),
 * byte/line threshold enforcement, and stream output formatting. Zero external npm dependencies.
 */
export interface BufferSummaryOptions {
    maxLines?: number;
    maxBytes?: number;
    summaryLinesToKeep?: number;
}
export declare class BroccoliCommandOutputBuffer {
    private chunks;
    private readonly defaultMaxLines;
    private readonly defaultMaxBytes;
    private totalBytes;
    private totalLines;
    constructor(defaultMaxLines?: number, defaultMaxBytes?: number);
    /**
     * Appends a chunk of terminal stdout/stderr data.
     */
    appendChunk(chunk: string): void;
    /**
     * Returns complete accumulated raw output text.
     */
    getRawOutput(): string;
    /**
     * Formats output for display, truncating intermediate lines if byte/line bounds are exceeded.
     */
    getFormattedSummary(options?: BufferSummaryOptions): string;
    /**
     * Clears accumulated buffer.
     */
    clear(): void;
}
