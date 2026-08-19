/**
 * [LAYER: SESSIONS EXTENSION]
 * broccolidb-cas.ts
 *
 * 256-Way Sharded Content-Addressable Storage (CAS) Vault with Adaptive Brotli Compression,
 * Cryptographic Read-Verification, and Automatic Corruption Quarantine (Phase 71 / ADR-120).
 *
 * Zero external dependencies. Uses Node.js built-ins (node:fs/promises, node:crypto, node:zlib).
 */
import type { CasStorageStats } from "../../../core/contracts/broccolidb.contracts.js";
export declare class StorageIntegrityError extends Error {
    constructor(message: string, options?: ErrorOptions);
}
export declare class BroccoliCASStorageService {
    private readonly baseDir;
    private readonly blobsDir;
    private readonly corruptDir;
    private readonly verifiedCache;
    private corruptCount;
    private isStarted;
    constructor(workspaceRoot?: string);
    start(): Promise<void>;
    stop(): Promise<void>;
    /**
     * Computes normalized SHA-256 hash of content.
     */
    static computeSha256(content: Buffer | string): string;
    /**
     * Stores a content buffer or string into the Content-Addressable Storage vault.
     * Returns the unique content hash.
     */
    store(content: Buffer | string): Promise<string>;
    /**
     * Reads raw decompressed content from CAS.
     * Automatically verifies cryptographic hash and quarantines corrupted payloads.
     */
    read(hash: string): Promise<Buffer | null>;
    /**
     * Checks whether a blob exists in CAS.
     */
    exists(hash: string): Promise<boolean>;
    /**
     * Quarantines a corrupted blob to the corrupt directory with an audit manifest entry.
     */
    private quarantineBlob;
    /**
     * Runs 2-Phase Mark-Sweep Garbage Collection.
     * Removes loose blobs that are not in the referenced hashes set.
     */
    pruneUnreferenced(referencedHashes: Set<string>): Promise<number>;
    /**
     * Computes comprehensive CAS vault statistics.
     */
    getStats(): Promise<CasStorageStats>;
    getBaseDir(): string;
}
