import { AbstractPlatformAdapter } from "../abstract-platform-adapter.js";
import type { GatewayPlatformType } from "../../../../core/contracts/gateway.contracts.js";
/**
 * Telegram Bot API Protocol Adapter (4096-character chunk limit).
 */
export declare class TelegramProtocolAdapter extends AbstractPlatformAdapter {
    readonly platform: GatewayPlatformType;
    readonly maxChunkLength = 4096;
    sendChunk(channelId: string, chunk: string, threadId?: string): Promise<{
        success: boolean;
        messageId?: string;
        error?: string;
    }>;
}
