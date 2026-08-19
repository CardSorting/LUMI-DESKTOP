import type { GatewayPlatformType, IGatewayPlatformAdapter } from "../../../core/contracts/gateway.contracts.js";
/**
 * Base Abstract Platform Protocol Adapter.
 *
 * Implements bounded text chunking and character limit partitioning.
 */
export declare abstract class AbstractPlatformAdapter implements IGatewayPlatformAdapter {
    abstract readonly platform: GatewayPlatformType;
    abstract readonly maxChunkLength: number;
    formatMessageChunks(rawText: string): readonly string[];
    abstract sendChunk(channelId: string, chunk: string, threadId?: string): Promise<{
        success: boolean;
        messageId?: string;
        error?: string;
    }>;
}
