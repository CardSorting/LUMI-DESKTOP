/**
 * media-source.contracts.ts
 *
 * Core contracts, data types, and invariants for
 * Unified Media Source Resolver, Magic-Byte MIME Perception & Multimodal Ingestion
 * (Phase 122 / ADR-098 / Target #55).
 */
export const DEFAULT_MEDIA_SOURCE_CONFIG = {
    maxIngestBytes: 50 * 1024 * 1024, // 50MB
    allowHttp: true,
    allowLocal: true,
    permittedKinds: ["image", "video"],
};
