export interface RipgrepMatch {
    filePath: string;
    lineNumber: number;
    lineContent: string;
}
/**
 * RipgrepSearchService.
 * Absorbed from packages/codemarie/src/services/ripgrep (Pass 77 / ADR-012).
 *
 * High-speed pattern matching across workspace files.
 */
export declare class RipgrepSearchService {
    search(query: string, searchDir: string): Promise<RipgrepMatch[]>;
}
