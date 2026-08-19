/**
 * subdir-hints-supervisor.ts
 *
 * Master supervisor coordinating progressive subdirectory context discovery,
 * dynamic instruction hints, SHA-256 deduplication, and prefix-cache preservation
 * (Phase 129 / ADR-105 / Target #84).
 */
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
export class SubdirHintsSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    getSubstrate() {
        return this.substrate;
    }
    getEngine() {
        return this.engine;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    registerVirtualHint(directoryPath, filename, content) {
        this.substrate.registerVirtualHint(path.resolve(directoryPath), filename, content);
    }
    getDiscoveredHints() {
        return this.substrate.getDiscoveredHints();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getMetricsReport() {
        return this.substrate.getMetricsReport();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    /**
     * Inspects tool arguments and loads any progressive subdirectory hints on first access.
     */
    async checkToolCall(toolName, args = {}) {
        const tStart = performance.now();
        const config = this.substrate.getConfig();
        const workingDir = path.resolve(config.workingDir);
        const candidates = this.engine.extractCandidateDirectories(toolName, args, config);
        this.substrate.recordCheck(candidates.length);
        const hintsFound = [];
        for (const dirPath of candidates) {
            if (this.substrate.isDirectoryLoaded(dirPath)) {
                continue;
            }
            this.substrate.markDirectoryLoaded(dirPath);
            // Check virtual hints first
            const virtualList = this.substrate.getVirtualHintsForDirectory(dirPath);
            if (virtualList.length > 0) {
                for (const v of virtualList) {
                    const content = v.content.slice(0, config.maxHintChars).trim();
                    const digest = this.engine.computeDigest(content);
                    if (this.substrate.isDigestLoaded(digest)) {
                        this.substrate.recordDuplicateSkipped();
                        continue;
                    }
                    const relativeDirectory = path.relative(workingDir, dirPath);
                    const hint = {
                        directoryPath: dirPath,
                        relativeDirectory,
                        filename: v.filename,
                        content,
                        contentDigest: digest,
                        charCount: content.length,
                        discoveredAt: Date.now(),
                    };
                    this.substrate.addDiscoveredHint(hint);
                    hintsFound.push(hint);
                }
                continue;
            }
            // Check filesystem hints
            for (const filename of config.hintFilenames) {
                const filePath = path.join(dirPath, filename);
                try {
                    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
                        const rawContent = fs.readFileSync(filePath, "utf8");
                        const content = rawContent.slice(0, config.maxHintChars).trim();
                        if (!content)
                            continue;
                        const digest = this.engine.computeDigest(content);
                        if (this.substrate.isDigestLoaded(digest)) {
                            this.substrate.recordDuplicateSkipped();
                            continue;
                        }
                        const relativeDirectory = path.relative(workingDir, dirPath);
                        const hint = {
                            directoryPath: dirPath,
                            relativeDirectory,
                            filename,
                            content,
                            contentDigest: digest,
                            charCount: content.length,
                            discoveredAt: Date.now(),
                        };
                        this.substrate.addDiscoveredHint(hint);
                        hintsFound.push(hint);
                        break; // First match per directory
                    }
                }
                catch {
                    // Ignore filesystem errors
                }
            }
        }
        const formattedAttachment = hintsFound.length > 0 ? this.engine.formatHintAttachment(hintsFound) : undefined;
        return {
            hintsFound,
            formattedAttachment,
            inspectedPaths: candidates,
            durationMs: Number((performance.now() - tStart).toFixed(4)),
        };
    }
    getGroupedHints(groupBy, sortBy, direction) {
        return this.substrate.getGroupedHints(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryHintsDsl(query);
    }
    bulkPurge(hintKeys) {
        return this.substrate.bulkPurgeHints(hintKeys);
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
}
