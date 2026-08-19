/**
 * deterministic-title-generator.ts
 *
 * Two-Stage Epistemic Session Title Generation Engine (Target #42 / Phase 109 / ADR-085).
 * - Stage 1 (Instant Derived): Zero-cost, <= 0.01 ms word-bounded deterministic title from first non-empty user line.
 * - Stage 2 (LLM Upgraded): Small-model JSON-schema constrained 3-7 word imperative title with fallback prose cleaning.
 * - Strict Provenance Enforcer: (user > llm > derived).
 */
import { type TitleGenerationOptions, type TitleGenerationResult } from "../../../core/contracts/title-insights.contracts.js";
export declare class DeterministicTitleGenerator {
    /**
     * Strip machine-authored control wrappers and machine prefixes from messages.
     * Handles nested wrappers recursively up to safety bounds.
     */
    stripControlWrappers(text: string): string;
    /**
     * Summarize user message to extract clean text worth titling.
     * Strips skill scaffolding and control wrappers.
     */
    summarizeUserMessage(userMessage: string): string;
    /**
     * Determine whether a user message represents titleable user intent.
     * Returns false for machine-authored openers, compaction notes, or empty text.
     */
    isTitleableUserMessage(userMessage: string): boolean;
    /**
     * Stage 1: Instant Derived Title Generation.
     * Zero model calls, deterministic, completes in <= 0.01 ms.
     * Truncates at word boundaries to MAX_DERIVED_TITLE_CHARS.
     */
    deriveTitle(userMessage: string, maxChars?: number): string | null;
    /**
     * Extract title text from structured or unstructured LLM output.
     */
    extractTitleText(content: string): string;
    /**
     * Clean and normalize model-generated title text.
     */
    cleanTitle(text: string, maxChars?: number): string | null;
    /**
     * Build the prompt for LLM title generation.
     */
    buildTitlePrompt(userMessage: string, language?: string): string;
    /**
     * Execute full two-stage title generation.
     * If llmCall is provided, Stage 2 executes asynchronously/synchronously and upgrades the derived title.
     */
    generateTitle(userMessage: string, options?: TitleGenerationOptions, llmCall?: (prompt: string) => Promise<string>): Promise<TitleGenerationResult>;
}
