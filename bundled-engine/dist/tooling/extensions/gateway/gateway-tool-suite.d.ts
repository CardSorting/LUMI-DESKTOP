/**
 * gateway-tool-suite.ts
 *
 * Model tool surface for the Native Messaging Gateway Subsystem (Phase 95 / ADR-125).
 * Exposes 16 specialized model tools covering outbound dispatch, interactive action cards,
 * omnichannel contact identity, handover co-pilot modes, internal whisper notes, media attachments,
 * reaction ledgers, and platform health telemetry.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { GatewaySupervisor } from "../../../agents/extensions/gateway/gateway-supervisor.js";
import { BroccoliGatewaySubstrate } from "../../../sessions/extensions/gateway/broccoli-gateway-substrate.js";
import { GatewayDeliveryLedger } from "../../../sessions/extensions/gateway/gateway-delivery-ledger.js";
export declare class GatewayToolSuite {
    private readonly supervisor;
    private readonly legacySubstrate?;
    private readonly legacyLedger?;
    constructor(supervisorOrDispatcher: GatewaySupervisor | any, substrate?: BroccoliGatewaySubstrate, ledger?: GatewayDeliveryLedger);
    executeTool(toolName: string, args?: Record<string, unknown>): Promise<Record<string, unknown>>;
    getTools(): ToolDefinition[];
}
