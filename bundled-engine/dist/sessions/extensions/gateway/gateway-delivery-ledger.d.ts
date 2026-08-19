import type { GatewayDeliveryStatus, GatewayOutboundPayload, IGatewayDeliveryLedger } from "../../../core/contracts/gateway.contracts.js";
/**
 * Bounded Delivery Ledger for Outbound Gateway Payloads.
 *
 * Enforces a strict 500-item maximum capacity with automatic backpressure pruning.
 */
export declare class GatewayDeliveryLedger implements IGatewayDeliveryLedger {
    private readonly maxCapacity;
    private readonly items;
    private readonly insertionOrder;
    constructor(maxCapacity?: number);
    enqueue(payload: Omit<GatewayOutboundPayload, "chunks" | "status" | "attempts" | "timestampMs">, chunks: readonly string[]): GatewayOutboundPayload;
    markStatus(payloadId: string, status: GatewayDeliveryStatus, error?: string): void;
    getPending(): readonly GatewayOutboundPayload[];
    getHistory(limit?: number): readonly GatewayOutboundPayload[];
    clear(): void;
}
