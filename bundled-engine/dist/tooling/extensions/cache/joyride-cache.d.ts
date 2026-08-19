/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 106: JoyRide Bounded Hot-Path Execution Cache
 *
 * Provides a zero-GC, bounded memory-budgeted LRU execution cache with secret
 * pattern sanitization, command safety classification, and hit/miss diagnostics.
 */
export type JoyRideCacheKind = "hotExecution" | "taskLocal" | "workspaceIndex" | "verification" | "scratchArtifact";
export interface JoyRideCacheEntry<T = unknown> {
    key: string;
    kind: JoyRideCacheKind;
    value: T;
    bytes: number;
    taskId?: string;
    timestamp: number;
    ttlMs?: number;
    metadata?: Record<string, unknown>;
}
export interface JoyRideCacheStats {
    totalEntries: number;
    totalBytes: number;
    maxBytes: number;
    hitCount: number;
    missCount: number;
    hitRatio: number;
    redactionCount: number;
}
export type CommandSafetyTier = "safe_readonly" | "workspace_mutating" | "system_dangerous";
/**
 * Classifies CLI command executions for hot-path caching safety.
 */
export declare class HotPathCommandClassifier {
    static classify(command: string): CommandSafetyTier;
    static isCacheable(command: string): boolean;
}
import { BroccoliJoyRideDiagnostics } from "./broccolidb-joyride-diagnostics.js";
import { BroccoliJoyRideContractVerifier } from "./broccolidb-joyride-contract.js";
import { BroccoliJoyRideDecisionLog } from "./broccolidb-joyride-decision-log.js";
/**
 * Bounded, invalidation-aware LRU execution cache for active agent hot paths.
 */
export declare class JoyRideHotPathCache {
    private readonly entries;
    private readonly maxBytes;
    private currentBytes;
    private hitCount;
    private missCount;
    private redactionCount;
    readonly diagnostics: BroccoliJoyRideDiagnostics;
    readonly contractVerifier: BroccoliJoyRideContractVerifier;
    readonly decisionLog: BroccoliJoyRideDecisionLog;
    constructor(maxBytes?: number);
    /**
     * Sanitizes potential secrets from string or object values before caching.
     */
    sanitize<T>(input: T): T;
    /**
     * Stores a result in the hot-path cache with automatic LRU eviction.
     */
    set<T>(key: string, value: T, kind?: JoyRideCacheKind, taskId?: string, ttlMs?: number, metadata?: Record<string, unknown>): boolean;
    /**
     * Retrieves a cached value if hit and non-expired.
     */
    get<T>(key: string): T | undefined;
    /**
     * Removes an entry from the cache.
     */
    delete(key: string): boolean;
    /**
     * Invalidates entries matching a specific task ID or cache kind.
     */
    invalidateTask(taskId: string): number;
    /**
     * Clears the entire cache.
     */
    clear(): void;
    /**
     * Returns current operational metrics.
     */
    getStats(): JoyRideCacheStats;
}
