import { AbstractPlatformAdapter } from "../abstract-platform-adapter.js";
/**
 * Telegram Bot API Protocol Adapter (4096-character chunk limit).
 */
export class TelegramProtocolAdapter extends AbstractPlatformAdapter {
    platform = "telegram";
    maxChunkLength = 4096;
    async sendChunk(channelId, chunk, threadId) {
        // Virtualized / live adapter simulation
        return {
            success: true,
            messageId: `tg-msg-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        };
    }
}
