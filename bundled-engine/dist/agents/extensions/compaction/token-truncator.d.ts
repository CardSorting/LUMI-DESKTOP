import type { SessionMessage } from "../../../core/contracts/session.contracts.js";
export interface TokenTruncationOptions {
    preserveRecentTurns?: number;
}
/**
 * TokenTruncator.
 * Absorbed in Pass 59 (ADR-033 / ADR-012).
 *
 * Truncates middle messages in turn history while preserving system prompt and recent turns.
 */
export declare class TokenTruncator {
    truncateMessages(messages: SessionMessage[], maxCount: number): SessionMessage[];
    estimateMessages(messages: readonly SessionMessage[]): number;
    /**
     * Final provider-boundary guard. It keeps policy messages exact, selects
     * complete recent user turns, and only middle-truncates the newest payload
     * when one message cannot fit on its own.
     */
    truncateToTokenBudget(messages: readonly SessionMessage[], maxTokens: number, options?: TokenTruncationOptions): SessionMessage[];
    private groupTurns;
    private fitNewestTurn;
    private fitPinnedMessages;
}
