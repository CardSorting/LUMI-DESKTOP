export interface ParsedSemver {
    major: number;
    minor: number;
    patch: number;
    prerelease?: string;
}
/**
 * SemanticVersionComparator.
 * Absorbed from packages/utils/src/version.ts (Pass 56 / ADR-012).
 *
 * Parses and compares semantic version strings for package integrity checks.
 */
export declare class SemanticVersionComparator {
    parse(versionStr: string): ParsedSemver | undefined;
    compare(v1Str: string, v2Str: string): number;
    isCompatible(v1Str: string, targetRangeStr: string): boolean;
}
