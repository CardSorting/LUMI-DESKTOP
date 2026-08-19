/**
 * integrations-tool-suite.ts
 *
 * Model tool surface for the Enterprise Integrations Hub Subsystem (Phase 96 / ADR-126 / Target #72):
 * 30 specialized model tools covering unified cross-service schemas (GitHub, Linear, Notion, Stripe, Supabase, Sentry, Vercel),
 * 1-click workflow recipe automation, rate limiting, DSL search, swimlanes, dashboards, and exporters.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { IntegrationsSupervisor } from "../../../agents/extensions/integrations/integrations-supervisor.js";
import { BroccoliIntegrationsSubstrate } from "../../../sessions/extensions/integrations/broccoli-integrations-substrate.js";
import { DeterministicIntegrationsEngine } from "./deterministic-integrations-engine.js";
export declare class IntegrationsToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisorOrSubstrate?: IntegrationsSupervisor | BroccoliIntegrationsSubstrate, engine?: DeterministicIntegrationsEngine);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
