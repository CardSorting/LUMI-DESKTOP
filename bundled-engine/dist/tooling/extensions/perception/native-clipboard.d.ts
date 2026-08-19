export interface ClipboardOperationResult {
    success: boolean;
    content: string;
    error?: string;
}
/**
 * Pass 85: Native Clipboard Bridge
 * Ingests OS clipboard integration concepts from `packages/natives`.
 * Exposes cross-platform clipboard perception without requiring binary bindings.
 */
export declare class NativeClipboardBridge {
    private inMemoryBuffer;
    constructor(initialContent?: string);
    readText(): ClipboardOperationResult;
    writeText(text: string): ClipboardOperationResult;
    hasText(): boolean;
    clear(): ClipboardOperationResult;
}
