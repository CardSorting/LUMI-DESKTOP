/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 109: Context Staleness Tracker & Cognitive Freshness Guard
 *
 * Ensures cognitive freshness by tracking file read content signatures, edit timestamps,
 * and external workspace modifications to detect and flag stale context entries.
 */
import * as fs from "node:fs";
import * as path from "node:path";
/**
 * Tracks read content signatures and modification times to detect stale context.
 */
export class ContextStalenessTracker {
    contextMap = new Map();
    cwd;
    constructor(cwd = process.cwd()) {
        this.cwd = cwd;
    }
    /**
     * Computes a lightweight bitwise signature for content tracking.
     */
    static calculateSignature(content) {
        let hash = 0;
        const str = content.trim();
        for (let i = 0; i < str.length; i++) {
            hash = (hash << 5) - hash + str.charCodeAt(i);
            hash |= 0;
        }
        return `sig-${Math.abs(hash).toString(16)}`;
    }
    getMtime(absolutePath) {
        try {
            const stat = fs.statSync(absolutePath);
            return stat.mtimeMs;
        }
        catch {
            return 0;
        }
    }
    /**
     * Records a file read into context with its content signature and timestamp.
     */
    recordRead(filePath, content) {
        const absolutePath = path.isAbsolute(filePath) ? filePath : path.resolve(this.cwd, filePath);
        const signature = ContextStalenessTracker.calculateSignature(content);
        const mtime = this.getMtime(absolutePath);
        const entry = {
            filePath,
            absolutePath,
            lastReadTimestamp: Date.now(),
            lastEditTimestamp: mtime,
            signature,
            content,
            isStale: false,
        };
        this.contextMap.set(absolutePath, entry);
        return entry;
    }
    /**
     * Records that a file was edited by an agent tool call or process.
     */
    recordEdit(filePath) {
        const absolutePath = path.isAbsolute(filePath) ? filePath : path.resolve(this.cwd, filePath);
        const entry = this.contextMap.get(absolutePath);
        if (entry) {
            entry.isStale = true;
            entry.staleReason = "File modified by internal tool execution";
            entry.lastEditTimestamp = Date.now();
        }
    }
    /**
     * Evaluates whether a tracked file is stale due to disk modification or edits.
     */
    checkStaleness(filePath) {
        const absolutePath = path.isAbsolute(filePath) ? filePath : path.resolve(this.cwd, filePath);
        const entry = this.contextMap.get(absolutePath);
        if (!entry) {
            return { isStale: false };
        }
        if (entry.isStale) {
            return { isStale: true, reason: entry.staleReason };
        }
        const currentMtime = this.getMtime(absolutePath);
        if (currentMtime > entry.lastEditTimestamp) {
            entry.isStale = true;
            entry.staleReason = "File content modified externally on disk";
            return { isStale: true, reason: entry.staleReason };
        }
        return { isStale: false };
    }
    /**
     * Audits all tracked files and returns a complete staleness report.
     */
    auditAll() {
        const staleEntries = [];
        for (const [absPath] of this.contextMap.keys()) {
            const check = this.checkStaleness(absPath);
            const entry = this.contextMap.get(absPath);
            if (check.isStale) {
                staleEntries.push(entry);
            }
        }
        return {
            totalTracked: this.contextMap.size,
            staleCount: staleEntries.length,
            staleEntries,
        };
    }
    /**
     * Clears staleness tracking map.
     */
    clear() {
        this.contextMap.clear();
    }
}
/**
 * Guard preventing stale context prompts from polluting model generation.
 */
export class CognitiveFreshnessGuard {
    static evaluatePromptContext(tracker, filePaths) {
        const warnings = [];
        for (const fp of filePaths) {
            const check = tracker.checkStaleness(fp);
            if (check.isStale) {
                warnings.push(`File '${fp}' context is stale: ${check.reason}`);
            }
        }
        return {
            fresh: warnings.length === 0,
            warnings,
        };
    }
}
