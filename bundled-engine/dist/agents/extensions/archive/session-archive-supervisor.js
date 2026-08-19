/**
 * session-archive-supervisor.ts
 *
 * Master supervisor coordinating multi-format session export, encrypted backup packaging,
 * integrity verification, and storage lifecycle (Phase 99 / ADR-053).
 */
import { DeterministicSessionArchiver } from "../../../tooling/extensions/archive/deterministic-session-archiver.js";
import { BroccoliArchiveSubstrate } from "../../../sessions/extensions/archive/broccoli-archive-substrate.js";
export class SessionArchiveSupervisor {
    archiver;
    substrate;
    constructor(archiver, substrate) {
        this.archiver = archiver;
        this.substrate = substrate;
    }
    /**
     * Exports session conversation turns in the requested format and records the resulting manifest.
     */
    exportSession(sessionId, turns, format = "markdown", options = {}) {
        let result;
        switch (format) {
            case "html":
                result = this.archiver.exportToHtml(sessionId, turns, options);
                break;
            case "jsonl":
                result = this.archiver.exportToJsonl(sessionId, turns);
                break;
            case "markdown":
            default:
                result = this.archiver.exportToMarkdown(sessionId, turns, options);
                break;
        }
        this.substrate.recordArchive(result, sessionId, turns.length);
        return result;
    }
    /**
     * Creates an in-memory binary backup archive packaging multiple virtual files.
     */
    createBackup(sessionId, files) {
        const result = this.archiver.exportToBinaryArchive(sessionId, files);
        this.substrate.recordArchive(result, sessionId, files.size);
        return result;
    }
    /**
     * Verifies the cryptographic SHA-256 integrity checksum of a stored archive.
     */
    verifyPackage(archiveId) {
        const document = this.substrate.getArchive(archiveId);
        if (!document) {
            return false;
        }
        return this.archiver.verifyArchiveIntegrity(document);
    }
    /**
     * Retrieves all session archive manifests or manifests for a specific session.
     */
    getManifests(sessionId) {
        if (sessionId) {
            return this.substrate.getManifestsForSession(sessionId);
        }
        return this.substrate.getAllManifests();
    }
    /**
     * Retrieves an exported document by archive ID.
     */
    getArchiveDocument(archiveId) {
        return this.substrate.getArchive(archiveId);
    }
    getAllManifests() {
        return this.substrate.listManifests();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getGroupedArchives(groupBy, sortBy, direction) {
        return this.substrate.getGroupedArchives(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryArchivesDsl(query);
    }
    bulkPurge(archiveIds) {
        return this.substrate.bulkPurgeArchives(archiveIds);
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
    getSubstrate() {
        return this.substrate;
    }
    getArchiver() {
        return this.archiver;
    }
}
