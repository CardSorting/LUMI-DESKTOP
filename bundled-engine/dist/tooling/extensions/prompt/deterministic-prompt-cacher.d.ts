/**
 * deterministic-prompt-cacher.ts
 *
 * In-memory zero-GC prompt cache boundary calculator & <think> scrubber (Phase 93 / ADR-045).
 */
import type { ByteStablePromptEnvelope, PromptCacheBreakpoint, ReasoningSanitizationResult } from "../../../core/contracts/prompt-cache.contracts.js";
export declare class DeterministicPromptCacher {
    /**
     * Computes a deterministic SHA-256 hash of the system prompt.
     */
    computeSystemPromptHash(prompt: string): string;
    /**
     * Scrubs raw <think> tags and chain-of-thought blocks from assistant responses.
     */
    scrubReasoning(rawContent: string): ReasoningSanitizationResult;
    /**
     * Calculates the byte-stable 4-breakpoint prompt cache envelope.
     */
    buildCachePlan(systemPrompt: string, messages?: readonly {
        role: string;
        content?: string;
    }[], tools?: readonly unknown[]): ByteStablePromptEnvelope;
    formatBreakpoint(breakpoint: PromptCacheBreakpoint): string;
    formatCacheEnvelope(envelope: ByteStablePromptEnvelope): string;
}
