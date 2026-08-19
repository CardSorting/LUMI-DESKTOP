import type { SessionMessage } from "../contracts/session.contracts.js";
/**
 * Conservative, tokenizer-free estimate suitable for admission control.
 *
 * ASCII prose is usually close to four characters per token, punctuation-heavy
 * code is denser, and non-ASCII code points are charged individually. The
 * estimate deliberately rounds up: a context guard should fail closed rather
 * than discover an overflow at the provider boundary.
 */
export declare function estimateTextTokens(content: string): number;
export declare function estimateMessageTokens(message: Pick<SessionMessage, "content" | "name" | "toolCallId">): number;
export declare function estimateMessagesTokens(messages: readonly SessionMessage[]): number;
/** Preserve both orientation and outcome when an individual payload must shrink. */
export declare function truncateTextToTokenBudget(content: string, maxTokens: number): string;
