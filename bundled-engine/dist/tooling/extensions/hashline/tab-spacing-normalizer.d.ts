/**
 * TabSpacingNormalizer.
 * Absorbed from packages/utils/src/tab-spacing.ts (Pass 55 / ADR-012).
 *
 * Normalizes tab characters to spaces (and vice versa) for accurate line delta matching.
 */
export declare class TabSpacingNormalizer {
    private readonly tabWidth;
    constructor(tabWidth?: number);
    expandTabs(text: string): string;
    unexpandSpaces(text: string): string;
}
