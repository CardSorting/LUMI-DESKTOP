/**
 * broccoli-media-source-substrate.ts
 *
 * In-memory Broccolidb repository storing resolved media descriptors,
 * hash audit ledgers, and MIME distribution telemetry (Phase 122 / ADR-098 / Target #55).
 */
import type { MediaSourceConfig, MediaSourceMetrics, MediaSourceWorkspaceSnapshot, ResolvedMedia } from "../../../core/contracts/media-source.contracts.js";
export declare class BroccoliMediaSourceSubstrate {
    private config;
    private readonly history;
    private readonly mediaCache;
    private totalResolutions;
    private totalBytesIngested;
    private failedResolutions;
    private readonly mimeCounts;
    setConfig(config: Partial<MediaSourceConfig>): void;
    getConfig(): MediaSourceConfig;
    recordResolution(media: ResolvedMedia): void;
    recordFailure(): void;
    getCachedMedia(sha256: string): ResolvedMedia | undefined;
    getHistory(): readonly ResolvedMedia[];
    getMetrics(): MediaSourceMetrics;
    createSnapshot(snapshotId: string): MediaSourceWorkspaceSnapshot;
    restoreSnapshot(snapshot: MediaSourceWorkspaceSnapshot): void;
    clear(): void;
}
