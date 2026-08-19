export interface PeekFileOptions {
    maxLines?: number;
    startLine?: number;
}
export interface PeekFileResult {
    filePath: string;
    totalLines: number;
    linesRead: number;
    content: string;
    isTruncated: boolean;
}
/**
 * BoundedFilePeeker.
 * Absorbed from packages/utils/src/peek-file.ts (Pass 44 / ADR-012).
 *
 * Peeks specific line ranges from large files without allocating entire file buffers in memory.
 */
export declare class BoundedFilePeeker {
    peekFile(filePath: string, options?: PeekFileOptions): Promise<PeekFileResult>;
}
