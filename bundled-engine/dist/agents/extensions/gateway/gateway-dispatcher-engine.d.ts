import type { GatewayMessageEnvelope, GatewayOutboundPayload, GatewayPlatformType, IGatewayDispatcher, IGatewayPlatformAdapter } from "../../../core/contracts/gateway.contracts.js";
import { BroccoliGatewaySubstrate } from "../../../sessions/extensions/gateway/broccoli-gateway-substrate.js";
import { GatewayDeliveryLedger } from "../../../sessions/extensions/gateway/gateway-delivery-ledger.js";
/**
 * Event-Driven Multi-Platform Gateway Dispatcher Engine.
 */
export declare class GatewayDispatcherEngine implements IGatewayDispatcher {
    private readonly substrate;
    private readonly ledger;
    private readonly adapters;
    constructor(substrate: BroccoliGatewaySubstrate, ledger: GatewayDeliveryLedger, customAdapters?: IGatewayPlatformAdapter[]);
    registerAdapter(adapter: IGatewayPlatformAdapter): void;
    getAdapter(platform: GatewayPlatformType): IGatewayPlatformAdapter | undefined;
    handleInboundMessage(envelope: GatewayMessageEnvelope): Promise<{
        dispatched: boolean;
        turnId?: string;
        error?: string;
    }>;
    broadcastMessage(platform: GatewayPlatformType, channelId: string, text: string, threadId?: string): Promise<GatewayOutboundPayload>;
}
