/**
 * deterministic-url-safety.ts
 *
 * SSRF Defense Firewall, Cloud Metadata & Private IP Blocker, and URL Normalizer
 * (Phase 118 / ADR-094 / Target #87).
 */
import { type IpAddressCategory, type UrlSafetyCheckResult, type UrlSafetyConfig, type UrlSafetyMetrics } from "../../../core/contracts/url-safety.contracts.js";
export declare class DeterministicUrlSafety {
    /**
     * Normalizes URLs into clean, safe ASCII URIs without double percent-encoding.
     */
    normalizeUrl(rawUrl: string): string;
    /**
     * Parse alternative IP representations (Integer, Hex, Octal, IPv4-mapped IPv6).
     */
    parseAlternativeIp(host: string): string | null;
    /**
     * Classifies an IPv4 or IPv6 address into security categories.
     */
    classifyIp(ip: string): IpAddressCategory;
    /**
     * Main URL safety check against SSRF vulnerabilities.
     */
    checkUrlSafety(rawUrl: string, options?: Partial<UrlSafetyConfig>): UrlSafetyCheckResult;
    /**
     * Formats a URL safety check result into a human-readable string.
     */
    formatCheckResult(result: UrlSafetyCheckResult): string;
    /**
     * Formats URL safety metrics into a summary line.
     */
    formatUrlSafetyMetrics(metrics: UrlSafetyMetrics): string;
}
