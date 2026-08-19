import { AbstractPlatformAdapter } from "../abstract-platform-adapter.js";
/**
 * Discord Bot / Webhook Protocol Adapter (2000-character chunk limit).
 */
export class DiscordProtocolAdapter extends AbstractPlatformAdapter {
    platform = "discord";
    maxChunkLength = 2000;
    async sendChunk(channelId, chunk, threadId) {
        return {
            success: true,
            messageId: `discord-msg-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        };
    }
}
