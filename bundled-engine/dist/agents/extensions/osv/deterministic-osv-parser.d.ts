/**
 * deterministic-osv-parser.ts
 *
 * Pure TypeScript OSV Command Ecosystem Parser, Package Extractor & Malware Filter
 * (Phase 128 / ADR-104 / Target #61).
 */
import type { OsvAdvisory, OsvScanResult, PackageEcosystem, ParsedPackageTarget } from "../../../core/contracts/osv-scanner.contracts.js";
export declare class DeterministicOsvParser {
    /**
     * Infers package ecosystem from command executable binary name.
     */
    inferEcosystem(command: string): PackageEcosystem | undefined;
    /**
     * Extracts package name and optional version from an npm argument token.
     */
    parseNpmPackage(token: string): {
        name: string;
        version?: string;
        scope?: string;
    } | undefined;
    /**
     * Extracts package name and optional version from a PyPI argument token.
     */
    parsePyPiPackage(token: string): {
        name: string;
        version?: string;
    } | undefined;
    /**
     * Extracts package target from command arguments given an ecosystem.
     */
    parsePackageFromArgs(args: string[], ecosystem: PackageEcosystem): ParsedPackageTarget | undefined;
    /**
     * Identifies if an advisory represents confirmed malware (MAL-*).
     */
    isMalwareAdvisory(advisory: {
        id: string;
        [key: string]: unknown;
    }): boolean;
    /**
     * Filters and normalizes raw OSV API JSON response into OsvAdvisory array.
     */
    parseAdvisories(vulns: Array<{
        id: string;
        summary?: string;
        details?: string;
        aliases?: string[];
        published?: string;
    }>): OsvAdvisory[];
    formatScanResult(result: OsvScanResult): string;
    formatAdvisory(advisory: OsvAdvisory): string;
}
