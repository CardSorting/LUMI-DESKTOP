import { AbstractPlatformAdapter } from "../abstract-platform-adapter.js";
import type { GatewayPlatformType } from "../../../../core/contracts/gateway.contracts.js";
/**
 * Slack Block Kit Protocol Adapter (3000-character chunk limit).
 */
export declare class SlackProtocolAdapter extends AbstractPlatformAdapter {
    readonly platform: GatewayPlatformType;
    readonly maxChunkLength = 3000;
    sendChunk(channelId: string, chunk: string, threadId?: string): Promise<{
        success: boolean;
        messageId?: string;
        error?: string;
    }>;
}
