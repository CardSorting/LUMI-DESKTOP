/**
 * website-policy-supervisor.ts
 *
 * Master supervisor coordinating website domain checks, dynamic rule additions,
 * shared file blocklists, and in-memory substrate tracking (Phase 120 / ADR-096 / Target #53).
 */
import type { BroccoliWebsitePolicySubstrate } from "../../../sessions/extensions/website_policy/broccoli-website-policy-substrate.js";
import type { DeterministicWebsitePolicy } from "./deterministic-website-policy.js";
import type { WebsiteAccessCheckResult, WebsitePolicyMetrics, WebsitePolicyRule, WebsitePolicySource } from "../../../core/contracts/website-policy.contracts.js";
export declare class WebsitePolicySupervisor {
    private readonly substrate;
    private readonly policyEngine;
    private enabled;
    constructor(substrate: BroccoliWebsitePolicySubstrate, policyEngine: DeterministicWebsitePolicy);
    setEnabled(enabled: boolean): void;
    isEnabled(): boolean;
    addRule(pattern: string, source?: WebsitePolicySource, sourcePath?: string): boolean;
    removeRule(pattern: string): boolean;
    loadSharedBlocklist(fileContent: string, sourcePath: string): number;
    checkAccess(urlOrHost: string): WebsiteAccessCheckResult;
    getRules(): readonly WebsitePolicyRule[];
    getHistory(): readonly WebsiteAccessCheckResult[];
    getMetrics(): WebsitePolicyMetrics;
    clear(): void;
}
