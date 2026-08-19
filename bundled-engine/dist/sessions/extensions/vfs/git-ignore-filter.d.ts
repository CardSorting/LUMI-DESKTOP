/**
 * GitIgnoreFilter.
 * Absorbed in Pass 67 (ADR-036 / ADR-012).
 *
 * Evaluates .gitignore matching rules during workspace indexing.
 */
export declare class GitIgnoreFilter {
    private readonly ignoredPatterns;
    constructor(customPatterns?: string[]);
    isIgnored(filePath: string): boolean;
}
