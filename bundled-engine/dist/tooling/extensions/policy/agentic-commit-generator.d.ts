export interface ConventionalCommitResult {
    type: "feat" | "fix" | "docs" | "style" | "refactor" | "perf" | "test" | "chore";
    scope: string;
    subject: string;
    fullMessage: string;
}
/**
 * AgenticCommitGenerator.
 * Absorbed from packages/coding-agent/src/commit (Pass 22 / ADR-012).
 *
 * Analyzes file diffs and generates clean conventional commit messages
 * following project rules (no emojis, direct technical prose).
 */
export declare class AgenticCommitGenerator {
    generateCommitMessage(modifiedFiles: readonly string[], addedFiles: readonly string[], summary: string): ConventionalCommitResult;
}
