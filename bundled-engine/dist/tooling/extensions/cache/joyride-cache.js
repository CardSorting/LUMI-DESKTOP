/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 106: JoyRide Bounded Hot-Path Execution Cache
 *
 * Provides a zero-GC, bounded memory-budgeted LRU execution cache with secret
 * pattern sanitization, command safety classification, and hit/miss diagnostics.
 */
const SECRET_VALUE_PATTERNS = [
    /sk-ant-api03-[a-zA-Z0-9\-_]{80,}/,
    /sk-[a-zA-Z0-9]{32,}/,
    /AIza[a-zA-Z0-9\-_]{30,}/,
    /gh[pousr]_[a-zA-Z0-9_]{30,}/,
    /xox[abp]-[a-zA-Z0-9-]{40,}/,
    /\bAKIA[0-9A-Z]{16}\b/,
    /\bBearer\s+[a-zA-Z0-9_\-.]{20,}\b/i,
    /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
];
const READONLY_COMMAND_PATTERNS = [
    /^\s*(git\s+(status|log|diff|branch|show)|ls|pwd|cat|head|tail|grep|find|node\s+-v|npm\s+-v|tsc\s+--version)\b/i,
];
const DANGEROUS_COMMAND_PATTERNS = [
    /^\s*(rm\s+-rf\s+\/|dd\s+if=|mkfs|chmod\s+-R\s+777|sudo|shutdown|reboot)\b/i,
];
/**
 * Classifies CLI command executions for hot-path caching safety.
 */
export class HotPathCommandClassifier {
    static classify(command) {
        const trimmed = command.trim();
        for (const pattern of DANGEROUS_COMMAND_PATTERNS) {
            if (pattern.test(trimmed)) {
                return "system_dangerous";
            }
        }
        for (const pattern of READONLY_COMMAND_PATTERNS) {
            if (pattern.test(trimmed)) {
                return "safe_readonly";
            }
        }
        return "workspace_mutating";
    }
    static isCacheable(command) {
        return this.classify(command) === "safe_readonly";
    }
}
import { BroccoliJoyRideDiagnostics } from "./broccolidb-joyride-diagnostics.js";
import { BroccoliJoyRideContractVerifier } from "./broccolidb-joyride-contract.js";
import { BroccoliJoyRideDecisionLog } from "./broccolidb-joyride-decision-log.js";
/**
 * Bounded, invalidation-aware LRU execution cache for active agent hot paths.
 */
export class JoyRideHotPathCache {
    entries = new Map();
    maxBytes;
    currentBytes = 0;
    hitCount = 0;
    missCount = 0;
    redactionCount = 0;
    diagnostics = new BroccoliJoyRideDiagnostics();
    contractVerifier = new BroccoliJoyRideContractVerifier();
    decisionLog = new BroccoliJoyRideDecisionLog();
    constructor(maxBytes = 32 * 1024 * 1024) {
        this.maxBytes = maxBytes;
    }
    /**
     * Sanitizes potential secrets from string or object values before caching.
     */
    sanitize(input) {
        if (typeof input === "string") {
            let sanitized = input;
            for (const pattern of SECRET_VALUE_PATTERNS) {
                if (pattern.test(sanitized)) {
                    sanitized = sanitized.replace(pattern, "[REDACTED_SECRET]");
                    this.redactionCount++;
                }
            }
            return sanitized;
        }
        if (typeof input === "object" && input !== null) {
            const json = JSON.stringify(input);
            let sanitizedJson = json;
            for (const pattern of SECRET_VALUE_PATTERNS) {
                if (pattern.test(sanitizedJson)) {
                    sanitizedJson = sanitizedJson.replace(pattern, "[REDACTED_SECRET]");
                    this.redactionCount++;
                }
            }
            try {
                return JSON.parse(sanitizedJson);
            }
            catch {
                return input;
            }
        }
        return input;
    }
    /**
     * Stores a result in the hot-path cache with automatic LRU eviction.
     */
    set(key, value, kind = "hotExecution", taskId, ttlMs, metadata) {
        const sanitizedValue = this.sanitize(value);
        const serialized = typeof sanitizedValue === "string" ? sanitizedValue : JSON.stringify(sanitizedValue);
        const bytes = Buffer.byteLength(serialized, "utf-8");
        if (bytes > this.maxBytes) {
            return false;
        }
        if (this.entries.has(key)) {
            this.delete(key);
        }
        while (this.currentBytes + bytes > this.maxBytes && this.entries.size > 0) {
            const oldestKey = this.entries.keys().next().value;
            if (oldestKey) {
                this.delete(oldestKey);
                this.diagnostics.recordPressureTrim();
            }
        }
        const entry = {
            key,
            kind,
            value: sanitizedValue,
            bytes,
            taskId,
            timestamp: Date.now(),
            ttlMs,
            metadata,
        };
        this.entries.set(key, entry);
        this.currentBytes += bytes;
        return true;
    }
    /**
     * Retrieves a cached value if hit and non-expired.
     */
    get(key) {
        const entry = this.entries.get(key);
        if (!entry) {
            this.missCount++;
            this.diagnostics.recordMiss();
            return undefined;
        }
        if (entry.ttlMs && Date.now() - entry.timestamp > entry.ttlMs) {
            this.delete(key);
            this.missCount++;
            this.diagnostics.recordMiss();
            return undefined;
        }
        // Refresh LRU order
        this.entries.delete(key);
        this.entries.set(key, entry);
        this.hitCount++;
        this.diagnostics.recordHit();
        return entry.value;
    }
    /**
     * Removes an entry from the cache.
     */
    delete(key) {
        const entry = this.entries.get(key);
        if (!entry) {
            return false;
        }
        this.currentBytes -= entry.bytes;
        return this.entries.delete(key);
    }
    /**
     * Invalidates entries matching a specific task ID or cache kind.
     */
    invalidateTask(taskId) {
        let count = 0;
        for (const [key, entry] of this.entries.entries()) {
            if (entry.taskId === taskId) {
                this.delete(key);
                count++;
            }
        }
        return count;
    }
    /**
     * Clears the entire cache.
     */
    clear() {
        this.entries.clear();
        this.currentBytes = 0;
    }
    /**
     * Returns current operational metrics.
     */
    getStats() {
        const totalRequests = this.hitCount + this.missCount;
        return {
            totalEntries: this.entries.size,
            totalBytes: this.currentBytes,
            maxBytes: this.maxBytes,
            hitCount: this.hitCount,
            missCount: this.missCount,
            hitRatio: totalRequests > 0 ? this.hitCount / totalRequests : 0,
            redactionCount: this.redactionCount,
        };
    }
}
