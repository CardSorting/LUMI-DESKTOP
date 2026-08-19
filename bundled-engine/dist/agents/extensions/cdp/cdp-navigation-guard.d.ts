import type { CdpNavigationPolicy } from "../../../core/contracts/cdp.contracts.js";
/**
 * Security boundary & navigation guardrail.
 *
 * Validates URLs before browser navigation, blocks SSRF and metadata endpoints,
 * and sanitizes sensitive credentials from DevTools protocol strings.
 */
export declare class CdpNavigationGuard {
    private readonly policy;
    constructor(policy?: Partial<CdpNavigationPolicy>);
    getPolicy(): CdpNavigationPolicy;
    validateNavigationUrl(urlString: string): {
        allowed: boolean;
        sanitizedUrl?: string;
        reason?: string;
    };
    redactCdpUrl(cdpUrl: string): string;
}
