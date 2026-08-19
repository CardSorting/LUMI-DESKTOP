/**
 * doc-extractor.contracts.ts
 *
 * Core contracts, data types, and binary/opaque extension sets for
 * Binary Extension Perception, Opaque Document Destruction Guard & Structured Document Extractor
 * (Phase 116 / ADR-092 / Target #49).
 */
export type DocumentFormat = "ipynb" | "docx" | "xlsx" | "pdf" | "text" | "opaque_container" | "binary";
export type BinaryCategory = "image" | "video" | "audio" | "archive" | "executable" | "bytecode" | "database" | "design" | "lockfile" | "font";
export interface DocumentExtractionOptions {
    maxChars?: number;
    maxRows?: number;
    maxCols?: number;
    includeOutputs?: boolean;
}
export interface DocumentExtractionResult {
    format: DocumentFormat;
    textContent: string;
    charCount: number;
    pageOrSheetCount?: number;
    truncated: boolean;
    metadata?: Record<string, unknown>;
}
export interface OpaqueWriteCheckResult {
    safe: boolean;
    format?: DocumentFormat;
    reason?: string;
    recommendedAction?: string;
}
export interface CachedExtractedDoc {
    path: string;
    format: DocumentFormat;
    charCount: number;
    extractedAt: number;
}
export interface DocExtractorMetrics {
    totalExtractions: number;
    totalCharsExtracted: number;
    totalOpaqueBlocks: number;
    cacheSize: number;
}
export interface DocExtractorWorkspaceSnapshot {
    snapshotId: string;
    timestamp: number;
    extractedCache: readonly CachedExtractedDoc[];
    metrics: {
        totalExtractions: number;
        totalCharsExtracted: number;
        totalOpaqueBlocks: number;
    };
}
export declare const BINARY_EXTENSIONS: ReadonlySet<string>;
export declare const OPAQUE_DOCUMENT_EXTENSIONS: ReadonlySet<string>;
export declare const EXTRACTABLE_EXTENSIONS: ReadonlySet<string>;
