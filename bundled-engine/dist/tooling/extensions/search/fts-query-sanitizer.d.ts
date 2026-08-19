import type { IFtsQuerySanitizer } from "../../../core/contracts/search.contracts.js";
/**
 * Deterministic FTS Query Sanitizer.
 *
 * Normalizes Unicode, removes/escapes FTS5 syntax control characters
 * (+{}():"^@/#&|~[]<>,;!?$=\'), detects CJK ideographs, and extracts
 * safe search tokens without throwing syntax errors.
 */
export declare class FtsQuerySanitizer implements IFtsQuerySanitizer {
    private static readonly SPECIAL_CHARS;
    private static readonly CJK_REGEX;
    sanitizeQuery(rawQuery: string): {
        cleanQuery: string;
        tokens: readonly string[];
        isCjk: boolean;
    };
}
