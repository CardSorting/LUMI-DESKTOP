/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 121: Zero-Dependency Broccoli CAS & Brotli Compacting Substrate
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/ContextCompactionService.ts).
 * Provides content-addressable SHA-256 blob storage, Brotli compression/decompression via node:zlib,
 * immutable context projection DAGs, and blob hash verification. Zero external npm dependencies.
 */
export interface CasBlobRecord {
    blobHash: string;
    sourceSha256: string;
    originalBytes: number;
    storedBytes: number;
    compressed: boolean;
    createdAt: number;
    payload: Buffer;
}
export interface ContextProjectionRecord {
    projectionId: string;
    parentProjectionId?: string;
    blobHashes: string[];
    totalOriginalBytes: number;
    totalStoredBytes: number;
    createdAt: number;
}
export declare class BroccoliCasCompactor {
    private readonly blobs;
    private readonly projections;
    /**
     * Computes SHA-256 hash string for payload.
     */
    static sha256(content: string | Buffer): string;
    /**
     * Stores a content string into the CAS storage repository with optional Brotli compression.
     */
    storeContent(content: string, compressThresholdBytes?: number): Promise<CasBlobRecord>;
    /**
     * Retrieves and inflates content from the CAS storage repository by source SHA-256 hash.
     */
    retrieveContent(sourceSha256: string): Promise<string | undefined>;
    /**
     * Creates an immutable context projection record linking blob hashes into a projection DAG.
     */
    createProjection(blobHashes: string[], parentProjectionId?: string): ContextProjectionRecord;
    /**
     * Returns operational metrics for CAS storage and projections.
     */
    getMetrics(): {
        totalBlobs: number;
        totalProjections: number;
        totalOriginalBytes: number;
        totalStoredBytes: number;
        compressionSavingsPercent: number;
    };
}
