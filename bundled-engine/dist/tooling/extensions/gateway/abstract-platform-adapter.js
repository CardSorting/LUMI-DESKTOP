/**
 * Base Abstract Platform Protocol Adapter.
 *
 * Implements bounded text chunking and character limit partitioning.
 */
export class AbstractPlatformAdapter {
    formatMessageChunks(rawText) {
        if (!rawText)
            return [];
        if (rawText.length <= this.maxChunkLength) {
            return [rawText];
        }
        const chunks = [];
        let remaining = rawText;
        while (remaining.length > 0) {
            if (remaining.length <= this.maxChunkLength) {
                chunks.push(remaining);
                break;
            }
            // Find natural split boundary (newline or whitespace)
            let splitIdx = remaining.lastIndexOf("\n", this.maxChunkLength);
            if (splitIdx === -1 || splitIdx < this.maxChunkLength * 0.5) {
                splitIdx = remaining.lastIndexOf(" ", this.maxChunkLength);
            }
            if (splitIdx === -1 || splitIdx < this.maxChunkLength * 0.3) {
                splitIdx = this.maxChunkLength;
            }
            chunks.push(remaining.substring(0, splitIdx).trimEnd());
            remaining = remaining.substring(splitIdx).trimStart();
        }
        return chunks;
    }
}
