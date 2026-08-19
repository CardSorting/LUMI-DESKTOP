/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 154: Zero-Dependency Broccoli Side Query Service
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/SideQueryService.ts).
 * Provides isolated out-of-band reasoning query evaluations without mutating engine turn state,
 * performing intent classification and constitutional policy pre-audits. Zero external npm dependencies.
 */
export interface SideQueryResult {
    queryId: string;
    response: string;
    estimatedTokens: number;
    durationMs: number;
}
export interface IntentClassification {
    intent: "REFACTOR" | "FIX" | "FEATURE" | "DESTRUCTIVE" | "TEST" | "DOCS" | "UNKNOWN";
    confidence: number;
    rawInput: string;
}
export declare class BroccoliSideQueryService {
    /**
     * Executes an isolated out-of-band reasoning query.
     */
    executeIsolatedReasoning(prompt: string): Promise<SideQueryResult>;
    /**
     * Classifies user intent into key operational categories.
     */
    classifyIntent(userInput: string): IntentClassification;
}
