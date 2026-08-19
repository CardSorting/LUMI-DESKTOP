/**
 * deterministic-session-archiver.ts
 *
 * Deterministic in-memory multi-format session exporter and archive packager (Phase 99 / ADR-053).
 */
import type { ExportOptions, ExportedDocumentResult, ExportedTurnItem } from "../../../core/contracts/session-archive.contracts.js";
export declare class DeterministicSessionArchiver {
    /**
     * Sanitizes text to prevent HTML injection and XSS vulnerabilities.
     */
    private escapeHtml;
    /**
     * Computes deterministic SHA-256 checksum for content.
     */
    private computeChecksum;
    /**
     * Exports session conversation turns into clean, injection-safe GitHub-Flavored Markdown.
     */
    exportToMarkdown(sessionId: string, turns: readonly ExportedTurnItem[], options?: ExportOptions): ExportedDocumentResult;
    /**
     * Exports session conversation turns into a beautiful, self-contained standalone HTML5 document.
     */
    exportToHtml(sessionId: string, turns: readonly ExportedTurnItem[], options?: ExportOptions): ExportedDocumentResult;
    /**
     * Exports session conversation turns into deterministic JSONL format.
     */
    exportToJsonl(sessionId: string, turns: readonly ExportedTurnItem[]): ExportedDocumentResult;
    /**
     * Packs a set of named virtual files into an in-memory binary backup archive.
     */
    exportToBinaryArchive(sessionId: string, files: ReadonlyMap<string, string | Uint8Array>): ExportedDocumentResult;
    /**
     * Verifies the SHA-256 integrity checksum of an exported document.
     */
    verifyArchiveIntegrity(document: ExportedDocumentResult): boolean;
    formatManifest(manifest: import("../../../core/contracts/session-archive.contracts.js").SessionArchiveManifest): string;
    formatExportResult(doc: ExportedDocumentResult): string;
}
