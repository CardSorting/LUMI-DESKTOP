/**
 * process-output-ring-buffer.ts
 *
 * High-performance, zero-GC circular byte ring buffer storing rolling process output.
 * Provides zero-allocation ANSI escape sequence stripping, bounded tail extraction,
 * and high-speed pattern detection.
 */
export declare class ProcessOutputRingBuffer {
    private readonly capacity;
    private readonly buffer;
    private head;
    private size;
    private totalBytesAppended;
    private readonly textDecoder;
    private readonly textEncoder;
    constructor(capacityBytes?: number);
    /**
     * Appends raw binary or string data to the rolling ring buffer.
     */
    append(data: Uint8Array | string): number;
    /**
     * Retrieves the raw linear bytes currently stored in the buffer.
     */
    getLinearBytes(): Uint8Array;
    /**
     * Extracts the recent output tail as a decoded UTF-8 string with optional ANSI stripping.
     */
    getTail(maxChars?: number, stripAnsi?: boolean): string;
    /**
     * Searches for substring or regex pattern in current buffer content.
     */
    matchPattern(pattern: string, isRegex?: boolean): string | null;
    getTotalBytes(): number;
    getStoredBytesCount(): number;
    clear(): void;
}
