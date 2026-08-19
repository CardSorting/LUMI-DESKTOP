import type { Eyes } from "../../../tooling/base/eyes.js";
import type { AnchoredHands } from "../../../tooling/extensions/hashline/hands.js";
export interface MentionResolutionResult {
    parsedPrompt: string;
    expandedContextBlocks: string[];
    resolvedMentions: string[];
}
/**
 * Workspace Mention Resolver.
 * Absorbed from packages/codemarie/src/core/mentions (Pass 9 / ADR-012).
 *
 * Parses dynamic prompt mentions (@file:<path>, @symbol:<name>, @git:staged, @terminal:last)
 * and expands them into structured context blocks for LLM turn composition.
 */
export declare class MentionResolver {
    private readonly mentionRegex;
    resolveMentions(prompt: string, cwd: string, eyes: Eyes, hands?: AnchoredHands): Promise<MentionResolutionResult>;
}
