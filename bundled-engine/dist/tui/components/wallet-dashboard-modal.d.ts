/**
 * wallet-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for visualizing Autonomous Agent Wallet portfolios,
 * dangerous token allowances, transaction simulations, and SLA health audits (Phase 91/93 / ADR-123 / ADR-043).
 */
import { BroccoliWalletSubstrate } from "../../sessions/extensions/wallet/broccoli-wallet-substrate.js";
export type WalletDashboardViewMode = "portfolios" | "allowances" | "simulations" | "health" | "raw";
export declare class WalletDashboardModal {
    private readonly substrate;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliWalletSubstrate);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: WalletDashboardViewMode): void;
    cycleViewMode(): WalletDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: WalletDashboardViewMode;
    };
    render(): string;
}
