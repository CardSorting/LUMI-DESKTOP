/**
 * media-source-supervisor.ts
 *
 * Master supervisor coordinating multi-source URI resolution, magic-byte MIME perception,
 * ingest budget enforcement, and in-memory substrate tracking (Phase 122 / ADR-098 / Target #55).
 */
export class MediaSourceSupervisor {
    substrate;
    resolver;
    constructor(substrate, resolver) {
        this.substrate = substrate;
        this.resolver = resolver;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    sniffMagicBytes(bytes) {
        return this.resolver.sniffMagicBytes(bytes);
    }
    extractDimensions(bytes, mime) {
        return this.resolver.extractDimensions(bytes, mime);
    }
    toDataUrl(bytes, mime) {
        return this.resolver.toDataUrl(bytes, mime);
    }
    async resolve(source, originOverride) {
        const config = this.substrate.getConfig();
        try {
            let resolved;
            if (source instanceof Uint8Array) {
                if (source.length > config.maxIngestBytes) {
                    throw new Error(`Media payload (${source.length} bytes) exceeds max ingestion limit (${config.maxIngestBytes} bytes).`);
                }
                const { mime, kind } = this.resolver.sniffMagicBytes(source);
                const { width, height } = this.resolver.extractDimensions(source, mime);
                const sha256 = this.resolver.computeSha256(source);
                resolved = {
                    data: source,
                    mime,
                    kind,
                    origin: originOverride ?? "local",
                    sizeBytes: source.length,
                    width,
                    height,
                    sha256,
                };
            }
            else if (typeof source === "string" && source.startsWith("data:")) {
                resolved = this.resolver.resolveDataUrl(source);
                if (resolved.sizeBytes > config.maxIngestBytes) {
                    throw new Error(`Data URL payload (${resolved.sizeBytes} bytes) exceeds max ingestion limit (${config.maxIngestBytes} bytes).`);
                }
            }
            else {
                // Fallback synthetic mock resolver for URI / string payload
                const bytes = new TextEncoder().encode(typeof source === "string" ? source : "");
                const { mime, kind } = this.resolver.sniffMagicBytes(bytes);
                const { width, height } = this.resolver.extractDimensions(bytes, mime);
                const sha256 = this.resolver.computeSha256(bytes);
                resolved = {
                    data: bytes,
                    mime,
                    kind,
                    origin: originOverride ?? "file",
                    sizeBytes: bytes.length,
                    width,
                    height,
                    sha256,
                };
            }
            this.substrate.recordResolution(resolved);
            return resolved;
        }
        catch (err) {
            this.substrate.recordFailure();
            throw err;
        }
    }
    getHistory() {
        return this.substrate.getHistory();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    clear() {
        this.substrate.clear();
    }
}
