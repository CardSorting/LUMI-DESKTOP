/**
 * deterministic-website-policy.ts
 *
 * Pure TypeScript Domain Wildcard Matcher, URL Normalizer & Policy Evaluator
 * (Phase 120 / ADR-096 / Target #53).
 */
import type { WebsiteAccessCheckResult, WebsitePolicyRule } from "../../../core/contracts/website-policy.contracts.js";
export declare class DeterministicWebsitePolicy {
    /**
     * Normalizes a hostname or URL to a clean lowercase domain string.
     */
    normalizeHost(hostOrUrl: string): string;
    /**
     * Normalizes a blocklist rule pattern.
     */
    normalizeRule(rule: string): string | null;
    /**
     * Evaluates if a target domain matches a rule pattern.
     * Supports:
     * 1. Exact match ('example.com' === 'example.com')
     * 2. Subdomain inheritance ('example.com' matches 'sub.example.com')
     * 3. Wildcard glob matching ('*.tracker.*' matches 'cdn.tracker.net')
     */
    matchesDomain(host: string, pattern: string): boolean;
    /**
     * Parses text lines from an external shared blocklist file.
     */
    parseBlocklistFile(content: string, sourcePath: string): WebsitePolicyRule[];
    /**
     * Checks whether a given host or URL is permitted by active website policy rules.
     */
    checkAccess(urlOrHost: string, rules: readonly WebsitePolicyRule[], enabled?: boolean): WebsiteAccessCheckResult;
}
