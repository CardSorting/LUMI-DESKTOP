/**
 * deterministic-media-resolver.ts
 *
 * Pure TypeScript Multi-Scheme URI Resolver, Magic-Byte MIME Sniffer,
 * Header Dimension Extractor & RFC 2397 Data-URL Synthesizer
 * (Phase 122 / ADR-098 / Target #55).
 */
import type { MediaKind, ResolvedMedia } from "../../../core/contracts/media-source.contracts.js";
export declare class DeterministicMediaResolver {
    /**
     * Sniffs magic bytes from the binary payload to determine genuine MIME type and MediaKind.
     */
    sniffMagicBytes(bytes: Uint8Array): {
        mime: string;
        kind: MediaKind;
    };
    /**
     * Extracts width and height from binary headers without rendering.
     */
    extractDimensions(bytes: Uint8Array, mime: string): {
        width?: number;
        height?: number;
    };
    /**
     * Computes SHA-256 hex string for binary payload.
     */
    computeSha256(bytes: Uint8Array): string;
    /**
     * Resolves an RFC 2397 Data URL into raw bytes, MIME, and dimensions.
     */
    resolveDataUrl(dataUrl: string): ResolvedMedia;
    /**
     * Encodes raw binary media into an RFC 2397 Data URL.
     */
    toDataUrl(bytes: Uint8Array, mime: string): string;
}
