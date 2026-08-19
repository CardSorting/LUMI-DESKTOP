/**
 * session-archive-supervisor.ts
 *
 * Master supervisor coordinating multi-format session export, encrypted backup packaging,
 * integrity verification, and storage lifecycle (Phase 99 / ADR-053).
 */
import type { ExportOptions, ExportedDocumentResult, ExportedTurnItem, SessionArchiveManifest, SessionExportFormat } from "../../../core/contracts/session-archive.contracts.js";
import { DeterministicSessionArchiver } from "../../../tooling/extensions/archive/deterministic-session-archiver.js";
import { BroccoliArchiveSubstrate } from "../../../sessions/extensions/archive/broccoli-archive-substrate.js";
export declare class SessionArchiveSupervisor {
    private archiver;
    private substrate;
    constructor(archiver: DeterministicSessionArchiver, substrate: BroccoliArchiveSubstrate);
    /**
     * Exports session conversation turns in the requested format and records the resulting manifest.
     */
    exportSession(sessionId: string, turns: readonly ExportedTurnItem[], format?: SessionExportFormat, options?: ExportOptions): ExportedDocumentResult;
    /**
     * Creates an in-memory binary backup archive packaging multiple virtual files.
     */
    createBackup(sessionId: string, files: ReadonlyMap<string, string | Uint8Array>): ExportedDocumentResult;
    /**
     * Verifies the cryptographic SHA-256 integrity checksum of a stored archive.
     */
    verifyPackage(archiveId: string): boolean;
    /**
     * Retrieves all session archive manifests or manifests for a specific session.
     */
    getManifests(sessionId?: string): readonly SessionArchiveManifest[];
    /**
     * Retrieves an exported document by archive ID.
     */
    getArchiveDocument(archiveId: string): ExportedDocumentResult | undefined;
    getAllManifests(): readonly SessionArchiveManifest[];
    auditHealth(): import("../../../core/contracts/session-archive.contracts.js").SessionArchiveHealthAuditReport;
    getMetrics(): import("../../../core/contracts/session-archive.contracts.js").SessionArchiveMetricsReport;
    getGroupedArchives(groupBy?: any, sortBy?: any, direction?: any): readonly import("../../../core/contracts/session-archive.contracts.js").SessionArchiveGroupedLane[];
    queryDsl(query: any): readonly SessionArchiveManifest[];
    bulkPurge(archiveIds: readonly string[]): import("../../../core/contracts/session-archive.contracts.js").SessionArchiveBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getSubstrate(): BroccoliArchiveSubstrate;
    getArchiver(): DeterministicSessionArchiver;
}
