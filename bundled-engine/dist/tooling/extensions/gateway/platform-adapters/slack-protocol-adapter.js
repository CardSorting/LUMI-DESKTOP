import { AbstractPlatformAdapter } from "../abstract-platform-adapter.js";
/**
 * Slack Block Kit Protocol Adapter (3000-character chunk limit).
 */
export class SlackProtocolAdapter extends AbstractPlatformAdapter {
    platform = "slack";
    maxChunkLength = 3000;
    async sendChunk(channelId, chunk, threadId) {
        return {
            success: true,
            messageId: `slack-msg-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        };
    }
}
