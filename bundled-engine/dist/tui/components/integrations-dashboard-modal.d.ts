/**
 * integrations-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing enterprise integrations,
 * connected provider endpoints, workflow recipes, and SLA health audits (Phase 96 / ADR-126 / Target #72).
 */
import { BroccoliIntegrationsSubstrate } from "../../sessions/extensions/integrations/broccoli-integrations-substrate.js";
import { DeterministicIntegrationsEngine } from "../../tooling/extensions/integrations/deterministic-integrations-engine.js";
export type IntegrationsDashboardViewMode = "overview" | "connections" | "recipes" | "health" | "raw";
export declare class IntegrationsDashboardModal {
    private readonly substrate;
    private readonly engine;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliIntegrationsSubstrate, engine?: DeterministicIntegrationsEngine);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: IntegrationsDashboardViewMode): void;
    cycleViewMode(): IntegrationsDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: IntegrationsDashboardViewMode;
    };
    render(): string;
}
