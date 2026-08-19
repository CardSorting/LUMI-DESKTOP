/**
 * deterministic-doc-extractor.ts
 *
 * High-performance, zero-dependency structured document text extractor,
 * binary extension classifier, and opaque document destruction guard
 * (Phase 116 / ADR-092 / Target #49).
 */
import { type DocumentExtractionOptions, type DocumentExtractionResult, type OpaqueWriteCheckResult } from "../../../core/contracts/doc-extractor.contracts.js";
export declare class DeterministicDocExtractor {
    /**
     * Fast pure-string check if a path has a binary extension.
     */
    hasBinaryExtension(filePath: string): boolean;
    /**
     * Fast pure-string check if a path is an opaque document container (.docx, .xlsx, etc.).
     */
    isOpaqueDocument(filePath: string): boolean;
    /**
     * Guard checking if a write operation targeting filePath would destroy an opaque container.
     */
    verifySafeWrite(filePath: string): OpaqueWriteCheckResult;
    /**
     * Extract text from Jupyter Notebook (.ipynb) files.
     */
    extractIpynb(data: string | Uint8Array | Buffer, options?: DocumentExtractionOptions): DocumentExtractionResult;
    /**
     * Extract text from OpenXML Word Document (.docx) files.
     */
    extractDocx(data: Uint8Array | Buffer, options?: DocumentExtractionOptions): DocumentExtractionResult;
    /**
     * Extract text and tabular data from OpenXML Excel Spreadsheet (.xlsx) files.
     */
    extractXlsx(data: Uint8Array | Buffer, options?: DocumentExtractionOptions): DocumentExtractionResult;
    /**
     * Extract text streams and font glyph sequences from PDF (.pdf) files.
     */
    extractPdfText(data: Uint8Array | Buffer, options?: DocumentExtractionOptions): DocumentExtractionResult;
    /**
     * Universal document extractor routing to specific handlers.
     */
    extractDocument(filePath: string, data: Uint8Array | Buffer | string, options?: DocumentExtractionOptions): DocumentExtractionResult;
    private readZipEntries;
    private parseWordXml;
    private decodeXmlEntities;
    private unescapePdfString;
}
