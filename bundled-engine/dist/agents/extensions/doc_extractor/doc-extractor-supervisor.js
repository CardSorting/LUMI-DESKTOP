/**
 * doc-extractor-supervisor.ts
 *
 * Master supervisor coordinating structured document extraction,
 * opaque document write protections, in-memory caching, and aggregate telemetry
 * (Phase 116 / ADR-092 / Target #49).
 */
export class DocExtractorSupervisor {
    substrate;
    extractor;
    constructor(substrate, extractor) {
        this.substrate = substrate;
        this.extractor = extractor;
    }
    /**
     * Extract clean text representation from a document file and record in cache.
     */
    extractDocument(filePath, data, options = {}) {
        const result = this.extractor.extractDocument(filePath, data, options);
        this.substrate.recordExtraction(filePath, result.format, result.charCount);
        return result;
    }
    /**
     * Fast pure-string check if a path has a binary extension.
     */
    hasBinaryExtension(filePath) {
        return this.extractor.hasBinaryExtension(filePath);
    }
    /**
     * Fast check if a path is an opaque document format (.docx, .xlsx, .pptx, etc.).
     */
    isOpaqueDocument(filePath) {
        return this.extractor.isOpaqueDocument(filePath);
    }
    /**
     * Verify if a write operation targeting filePath is safe from destroying opaque containers.
     */
    verifySafeWrite(filePath) {
        const check = this.extractor.verifySafeWrite(filePath);
        if (!check.safe) {
            this.substrate.recordOpaqueBlock();
        }
        return check;
    }
    getCachedDoc(filePath) {
        return this.substrate.getCachedDoc(filePath);
    }
    listCachedDocs() {
        return this.substrate.listCachedDocs();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    clear() {
        this.substrate.clear();
    }
}
