/**
 * broccoli-website-policy-substrate.ts
 *
 * In-memory Broccolidb repository storing active website policy rules,
 * access decision audit logs, and aggregate metrics (Phase 120 / ADR-096 / Target #53).
 */
import type { WebsiteAccessCheckResult, WebsitePolicyMetrics, WebsitePolicyRule, WebsitePolicyWorkspaceSnapshot } from "../../../core/contracts/website-policy.contracts.js";
export declare class BroccoliWebsitePolicySubstrate {
    private readonly rules;
    private readonly history;
    private totalChecks;
    private allowedCount;
    private blockedCount;
    setRule(rule: WebsitePolicyRule): void;
    removeRule(pattern: string): boolean;
    getRules(): readonly WebsitePolicyRule[];
    recordCheck(result: WebsiteAccessCheckResult): void;
    getHistory(): readonly WebsiteAccessCheckResult[];
    getMetrics(): WebsitePolicyMetrics;
    createSnapshot(snapshotId: string): WebsitePolicyWorkspaceSnapshot;
    restoreSnapshot(snapshot: WebsitePolicyWorkspaceSnapshot): void;
    clear(): void;
}
