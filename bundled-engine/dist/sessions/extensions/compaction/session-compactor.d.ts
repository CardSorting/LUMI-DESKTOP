import type { SessionMessage } from "../../../core/contracts/session.contracts.js";
import { BroccoliCasCompactor } from "./broccolidb-cas-compactor.js";
import { ContextDslEngine } from "../../../agents/extensions/compaction/context-dsl-engine.js";
export interface CompactorOptions {
    /** Compatibility guard for callers that budget by message count. */
    maxTurnHistory?: number;
    preserveSystemPrompt?: boolean;
    preserveRecentTurns?: number;
    summaryMaxTokens?: number;
}
export interface ContextCompactionPolicy {
    maxMessages?: number;
    /** Total provider input capacity after output and safety reserves. */
    maxInputTokens?: number;
    /** Compact before the hard limit to avoid provider-side blind truncation. */
    triggerInputTokens?: number;
    /** Desired post-compaction size, leaving room for subsequent tool rounds. */
    targetInputTokens?: number;
    /** Tokens consumed by system instructions, tools, or other pinned context. */
    reservedTokens?: number;
    preserveRecentTurns?: number;
    summaryMaxTokens?: number;
    force?: boolean;
}
export type CompactionReason = "none" | "message_limit" | "token_limit" | "manual";
export interface ContextCompactionReport {
    messages: SessionMessage[];
    compacted: boolean;
    reason: CompactionReason;
    inputMessageCount: number;
    outputMessageCount: number;
    inputTokens: number;
    outputTokens: number;
    summarizedMessageCount: number;
    preservedTurnCount: number;
    checkpointId?: string;
    overBudget: boolean;
}
/**
 * Hybrid context compactor: exact policy pinning + recent-turn selection + a
 * deterministic rolling checkpoint. The caller may provide a durable source
 * transcript so repeated compactions never summarize an earlier summary.
 */
export declare class SessionCompactor {
    private readonly maxTurnHistory;
    private readonly preserveSystemPrompt;
    private readonly preserveRecentTurns;
    private readonly summaryMaxTokens;
    private lastReport;
    readonly casCompactor: BroccoliCasCompactor;
    readonly dslEngine: ContextDslEngine;
    constructor(options?: CompactorOptions);
    compact(messages: SessionMessage[], policy?: ContextCompactionPolicy, sourceMessages?: readonly SessionMessage[]): SessionMessage[];
    compactWithReport(messages: readonly SessionMessage[], policy?: ContextCompactionPolicy, sourceMessages?: readonly SessionMessage[]): ContextCompactionReport;
    getLastReport(): ContextCompactionReport;
    static isCheckpoint(message: SessionMessage): boolean;
    private createCheckpoint;
    /** Stable address for resolving a checkpoint record against the durable transcript. */
    static referenceFor(message: SessionMessage): string;
    private normalizeContent;
    private extractCheckpointId;
    private groupTurns;
    private estimateStartingCutoff;
    private noopReport;
}
