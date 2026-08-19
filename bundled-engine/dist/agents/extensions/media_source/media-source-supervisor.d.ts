/**
 * media-source-supervisor.ts
 *
 * Master supervisor coordinating multi-source URI resolution, magic-byte MIME perception,
 * ingest budget enforcement, and in-memory substrate tracking (Phase 122 / ADR-098 / Target #55).
 */
import type { BroccoliMediaSourceSubstrate } from "../../../sessions/extensions/media_source/broccoli-media-source-substrate.js";
import type { DeterministicMediaResolver } from "./deterministic-media-resolver.js";
import type { MediaKind, MediaSourceConfig, MediaSourceMetrics, MediaSourceOrigin, ResolvedMedia } from "../../../core/contracts/media-source.contracts.js";
export declare class MediaSourceSupervisor {
    private readonly substrate;
    private readonly resolver;
    constructor(substrate: BroccoliMediaSourceSubstrate, resolver: DeterministicMediaResolver);
    configure(config: Partial<MediaSourceConfig>): void;
    getConfig(): MediaSourceConfig;
    sniffMagicBytes(bytes: Uint8Array): {
        mime: string;
        kind: MediaKind;
    };
    extractDimensions(bytes: Uint8Array, mime: string): {
        width?: number;
        height?: number;
    };
    toDataUrl(bytes: Uint8Array, mime: string): string;
    resolve(source: string | Uint8Array, originOverride?: MediaSourceOrigin): Promise<ResolvedMedia>;
    getHistory(): readonly ResolvedMedia[];
    getMetrics(): MediaSourceMetrics;
    clear(): void;
}
