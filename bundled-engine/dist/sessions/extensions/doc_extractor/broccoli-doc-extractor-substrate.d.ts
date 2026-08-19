/**
 * broccoli-doc-extractor-substrate.ts
 *
 * In-memory Broccolidb repository storing extracted document caches,
 * opaque write block ledgers, and extraction telemetry (Phase 116 / ADR-092 / Target #49).
 */
import type { CachedExtractedDoc, DocExtractorMetrics, DocExtractorWorkspaceSnapshot, DocumentFormat } from "../../../core/contracts/doc-extractor.contracts.js";
export declare class BroccoliDocExtractorSubstrate {
    private readonly documentCache;
    private totalExtractions;
    private totalCharsExtracted;
    private totalOpaqueBlocks;
    recordExtraction(path: string, format: DocumentFormat, charCount: number): void;
    getCachedDoc(path: string): CachedExtractedDoc | undefined;
    hasCachedDoc(path: string): boolean;
    listCachedDocs(): readonly CachedExtractedDoc[];
    recordOpaqueBlock(): void;
    getMetrics(): DocExtractorMetrics;
    createSnapshot(snapshotId: string): DocExtractorWorkspaceSnapshot;
    restoreSnapshot(snapshot: DocExtractorWorkspaceSnapshot): void;
    clear(): void;
}
