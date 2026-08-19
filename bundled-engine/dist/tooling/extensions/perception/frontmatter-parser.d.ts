export interface FrontmatterResult<T = Record<string, string>> {
    attributes: T;
    body: string;
}
/**
 * FrontmatterParser.
 * Absorbed from packages/utils/src/frontmatter.ts (Pass 43 / ADR-012).
 *
 * Extracts and parses YAML frontmatter headers from markdown documents and skills.
 */
export declare class FrontmatterParser {
    parse<T = Record<string, string>>(content: string): FrontmatterResult<T>;
}
