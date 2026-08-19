/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 109: Context Staleness Tracker & Cognitive Freshness Guard
 *
 * Ensures cognitive freshness by tracking file read content signatures, edit timestamps,
 * and external workspace modifications to detect and flag stale context entries.
 */
export interface ContextReadEntry {
    filePath: string;
    absolutePath: string;
    lastReadTimestamp: number;
    lastEditTimestamp: number;
    signature: string;
    content: string;
    isStale: boolean;
    staleReason?: string;
}
export interface StalenessReport {
    totalTracked: number;
    staleCount: number;
    staleEntries: ContextReadEntry[];
}
/**
 * Tracks read content signatures and modification times to detect stale context.
 */
export declare class ContextStalenessTracker {
    private readonly contextMap;
    private readonly cwd;
    constructor(cwd?: string);
    /**
     * Computes a lightweight bitwise signature for content tracking.
     */
    static calculateSignature(content: string): string;
    private getMtime;
    /**
     * Records a file read into context with its content signature and timestamp.
     */
    recordRead(filePath: string, content: string): ContextReadEntry;
    /**
     * Records that a file was edited by an agent tool call or process.
     */
    recordEdit(filePath: string): void;
    /**
     * Evaluates whether a tracked file is stale due to disk modification or edits.
     */
    checkStaleness(filePath: string): {
        isStale: boolean;
        reason?: string;
    };
    /**
     * Audits all tracked files and returns a complete staleness report.
     */
    auditAll(): StalenessReport;
    /**
     * Clears staleness tracking map.
     */
    clear(): void;
}
/**
 * Guard preventing stale context prompts from polluting model generation.
 */
export declare class CognitiveFreshnessGuard {
    static evaluatePromptContext(tracker: ContextStalenessTracker, filePaths: string[]): {
        fresh: boolean;
        warnings: string[];
    };
}
