/**
 * identity-federation-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing token leases,
 * pending OAuth2 PKCE device authorizations, tier quotas, and SLA health audits (Phase 98 / ADR-052 / Target #69).
 */
import { BroccoliAuthSubstrate } from "../../sessions/extensions/auth/broccoli-auth-substrate.js";
import { DeterministicAuthFederator } from "../../tooling/extensions/auth/deterministic-auth-federator.js";
export type IdentityFederationDashboardViewMode = "overview" | "leases" | "pending" | "health" | "raw";
export declare class IdentityFederationDashboardModal {
    private readonly substrate;
    private readonly federator;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliAuthSubstrate, federator?: DeterministicAuthFederator);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: IdentityFederationDashboardViewMode): void;
    cycleViewMode(): IdentityFederationDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: IdentityFederationDashboardViewMode;
    };
    render(): string;
}
