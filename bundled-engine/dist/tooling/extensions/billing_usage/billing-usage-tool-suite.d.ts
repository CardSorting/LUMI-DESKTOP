/**
 * billing-usage-tool-suite.ts
 *
 * Model tool surface for Dollar-Denominated Billing Usage, Dual-Tier Credit Meters & Telemetry (Phase 132 / ADR-108 / Target #65):
 * 30 specialized model tools for querying balances, executing debits, adding top-up credits,
 * refreshing plan allowances, setting thresholds, DSL search, swimlanes, dashboards, and exporters.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { BillingUsageSupervisor } from "../../../agents/extensions/billing_usage/billing-usage-supervisor.js";
export declare class BillingUsageToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: BillingUsageSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
