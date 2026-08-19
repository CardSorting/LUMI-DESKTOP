/**
 * doc-extractor-supervisor.ts
 *
 * Master supervisor coordinating structured document extraction,
 * opaque document write protections, in-memory caching, and aggregate telemetry
 * (Phase 116 / ADR-092 / Target #49).
 */
import type { BroccoliDocExtractorSubstrate } from "../../../sessions/extensions/doc_extractor/broccoli-doc-extractor-substrate.js";
import type { DeterministicDocExtractor } from "./deterministic-doc-extractor.js";
import type { CachedExtractedDoc, DocExtractorMetrics, DocumentExtractionOptions, DocumentExtractionResult, OpaqueWriteCheckResult } from "../../../core/contracts/doc-extractor.contracts.js";
export declare class DocExtractorSupervisor {
    private readonly substrate;
    private readonly extractor;
    constructor(substrate: BroccoliDocExtractorSubstrate, extractor: DeterministicDocExtractor);
    /**
     * Extract clean text representation from a document file and record in cache.
     */
    extractDocument(filePath: string, data: Uint8Array | Buffer | string, options?: DocumentExtractionOptions): DocumentExtractionResult;
    /**
     * Fast pure-string check if a path has a binary extension.
     */
    hasBinaryExtension(filePath: string): boolean;
    /**
     * Fast check if a path is an opaque document format (.docx, .xlsx, .pptx, etc.).
     */
    isOpaqueDocument(filePath: string): boolean;
    /**
     * Verify if a write operation targeting filePath is safe from destroying opaque containers.
     */
    verifySafeWrite(filePath: string): OpaqueWriteCheckResult;
    getCachedDoc(filePath: string): CachedExtractedDoc | undefined;
    listCachedDocs(): readonly CachedExtractedDoc[];
    getMetrics(): DocExtractorMetrics;
    clear(): void;
}
