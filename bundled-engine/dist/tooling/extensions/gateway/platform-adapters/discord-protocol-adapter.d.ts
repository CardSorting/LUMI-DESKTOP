import { AbstractPlatformAdapter } from "../abstract-platform-adapter.js";
import type { GatewayPlatformType } from "../../../../core/contracts/gateway.contracts.js";
/**
 * Discord Bot / Webhook Protocol Adapter (2000-character chunk limit).
 */
export declare class DiscordProtocolAdapter extends AbstractPlatformAdapter {
    readonly platform: GatewayPlatformType;
    readonly maxChunkLength = 2000;
    sendChunk(channelId: string, chunk: string, threadId?: string): Promise<{
        success: boolean;
        messageId?: string;
        error?: string;
    }>;
}
