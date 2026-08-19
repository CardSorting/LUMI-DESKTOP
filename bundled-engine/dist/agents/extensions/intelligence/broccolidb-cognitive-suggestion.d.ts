/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 133: Zero-Dependency Broccoli Cognitive Suggestion Engine
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/SuggestionService.ts).
 * Generates context-aware prompt suggestions based on active file paths, workspace diagnostics,
 * git status, and MD5 content hashes. Zero external npm dependencies.
 */
export interface PromptSuggestion {
    id: string;
    label: string;
    prompt: string;
    type: "fix" | "refactor" | "test" | "explain" | "general";
    confidence: number;
}
export declare class BroccoliCognitiveSuggestionEngine {
    private lastSuggestions;
    private lastFetchTime;
    private readonly DEBOUNCE_INTERVAL_MS;
    private readonly suggestionCache;
    calculateContentHash(filePath: string, content: string): string;
    /**
     * Generates context-aware edit suggestions based on workspace context.
     */
    generateSuggestions(params: {
        activeFilePath?: string;
        fileContent?: string;
        diagnostics?: string;
        gitStatus?: string;
    }): PromptSuggestion[];
}
