import type { AgentConfig } from "../../base/agent-config.js";
import type { SessionContext } from "../../../sessions/base/session-context.js";
import type { SessionMessage } from "../../../core/contracts/session.contracts.js";
import { BroccoliCognitiveSuggestionEngine } from "../intelligence/broccolidb-cognitive-suggestion.js";
import { ContextDslEngine } from "./context-dsl-engine.js";
import { PromptTemplateEngine } from "./prompt-template-engine.js";
export interface PromptComposerInput {
    config: AgentConfig;
    sessionContext: SessionContext;
    messages: SessionMessage[];
    skillsContext?: string;
    memoryContext?: string;
}
export declare class PromptComposer {
    readonly suggestionEngine: BroccoliCognitiveSuggestionEngine;
    readonly dslEngine: ContextDslEngine;
    readonly templateEngine: PromptTemplateEngine;
    /** `memoryContext` is retained for source compatibility but never promoted to system scope. */
    composeSystemPrompt(config: AgentConfig, skillsContext?: string, memoryContext?: string): string;
    compileTurnMessages(input: PromptComposerInput): SessionMessage[];
    /**
     * Rehydrates a fresh stateful provider thread after startup, failover,
     * rewind, or local compaction. JSON encoding gives code and DSL payloads
     * unambiguous boundaries and prevents delimiter-shaped user text from
     * escaping its original role.
     */
    composeThreadBootstrap(messages: readonly SessionMessage[], currentRequest: string): string;
}
