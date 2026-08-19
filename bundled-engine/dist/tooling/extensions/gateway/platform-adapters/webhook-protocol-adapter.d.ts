import { AbstractPlatformAdapter } from "../abstract-platform-adapter.js";
import type { GatewayPlatformType } from "../../../../core/contracts/gateway.contracts.js";
/**
 * Generic Webhook Protocol Adapter with HMAC SHA-256 verification.
 */
export declare class WebhookProtocolAdapter extends AbstractPlatformAdapter {
    readonly platform: GatewayPlatformType;
    readonly maxChunkLength = 65536;
    verifyWebhookSignature(payload: string, signature: string, secret: string): boolean;
    sendChunk(channelId: string, chunk: string, threadId?: string): Promise<{
        success: boolean;
        messageId?: string;
        error?: string;
    }>;
}
