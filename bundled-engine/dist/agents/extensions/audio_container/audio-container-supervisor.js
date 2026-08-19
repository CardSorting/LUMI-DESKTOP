/**
 * audio-container-supervisor.ts
 *
 * Master supervisor coordinating audio container sniffing, format repair,
 * in-memory audio caching, and metadata tracking (Phase 114 / ADR-090 / Target #47).
 */
import { createHash } from "node:crypto";
export class AudioContainerSupervisor {
    substrate;
    sniffer;
    constructor(substrate, sniffer) {
        this.substrate = substrate;
        this.sniffer = sniffer;
    }
    /**
     * Sniff raw audio buffer or base64 string.
     */
    sniffAudio(data, claimedPathOrExt) {
        const buffer = typeof data === "string" ? Buffer.from(data, "base64") : data;
        this.substrate.recordSniff();
        const result = this.sniffer.sniffAndRepair(buffer, claimedPathOrExt);
        if (result.isRepaired) {
            this.substrate.recordRepair();
        }
        return result;
    }
    /**
     * Repair filename extension based on actual binary content.
     */
    repairFilename(data, filename) {
        const buffer = typeof data === "string" ? Buffer.from(data, "base64") : data;
        return this.sniffer.repairFilename(buffer, filename);
    }
    /**
     * Cache audio payload with container verification and repair.
     */
    cacheAudio(params) {
        const buffer = typeof params.data === "string"
            ? Buffer.from(params.data, "base64")
            : Buffer.isBuffer(params.data)
                ? params.data
                : Buffer.from(params.data);
        const sniffResult = this.sniffAudio(buffer, params.pathOrUrl);
        const containerId = sniffResult.containerId ?? "ogg";
        const extension = sniffResult.canonicalExtension;
        const mimeType = sniffResult.mimeType ?? "audio/ogg";
        const hash = createHash("sha256").update(buffer).digest("hex");
        const cacheKey = `audio_${hash.slice(0, 16)}`;
        const entry = {
            cacheKey,
            originalPathOrUrl: params.pathOrUrl,
            containerId,
            extension,
            mimeType,
            sizeBytes: buffer.length,
            timestamp: Date.now(),
            payloadBase64: buffer.toString("base64"),
            metadata: params.metadata,
        };
        this.substrate.putCacheEntry(entry);
        return entry;
    }
    getCacheEntry(cacheKey) {
        return this.substrate.getCacheEntry(cacheKey);
    }
    listCacheEntries() {
        return this.substrate.listCacheEntries();
    }
    deleteCacheEntry(cacheKey) {
        return this.substrate.deleteCacheEntry(cacheKey);
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    clear() {
        this.substrate.clear();
    }
}
