import * as crypto from "node:crypto";
import { AbstractPlatformAdapter } from "../abstract-platform-adapter.js";
/**
 * Generic Webhook Protocol Adapter with HMAC SHA-256 verification.
 */
export class WebhookProtocolAdapter extends AbstractPlatformAdapter {
    platform = "webhook";
    maxChunkLength = 65536;
    verifyWebhookSignature(payload, signature, secret) {
        if (!payload || !signature || !secret)
            return false;
        try {
            const hmac = crypto.createHmac("sha256", secret).update(payload).digest("hex");
            const sigNormalized = signature.replace(/^sha256=/, "");
            return crypto.timingSafeEqual(Buffer.from(hmac), Buffer.from(sigNormalized));
        }
        catch {
            return false;
        }
    }
    async sendChunk(channelId, chunk, threadId) {
        return {
            success: true,
            messageId: `webhook-delivery-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        };
    }
}
