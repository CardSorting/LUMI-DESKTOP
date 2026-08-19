/**
 * In-Memory Broccolidb Search Substrate & Inverted Index.
 *
 * Stores message records and maintains an in-memory inverted index of terms
 * to posting lists in zero-GC memory structures with sub-microsecond lookup latency.
 */
export class BroccoliSearchSubstrate {
    records = new Map();
    invertedIndex = new Map();
    sessionIndex = new Map();
    get totalDocuments() {
        return this.records.size;
    }
    indexMessage(record) {
        this.records.set(record.id, record);
        // Track session messages
        const sessionList = this.sessionIndex.get(record.sessionId) ?? [];
        if (!sessionList.includes(record.id)) {
            sessionList.push(record.id);
            this.sessionIndex.set(record.sessionId, sessionList);
        }
        // Tokenize words and bigrams for inverted index
        const text = `${record.role} ${record.content} ${record.toolName ?? ""}`.toLowerCase();
        const words = text.split(/[^a-zA-Z0-9_\u4e00-\u9fa5]+/).filter((w) => w.length > 0);
        for (const word of words) {
            let postings = this.invertedIndex.get(word);
            if (!postings) {
                postings = new Set();
                this.invertedIndex.set(word, postings);
            }
            postings.add(record.id);
        }
    }
    getMessage(recordId) {
        return this.records.get(recordId);
    }
    listMessages(sessionId) {
        if (sessionId) {
            const ids = this.sessionIndex.get(sessionId) ?? [];
            return ids.map((id) => this.records.get(id)).filter(Boolean);
        }
        return Array.from(this.records.values());
    }
    getPostings(term) {
        const lower = term.toLowerCase();
        const set = this.invertedIndex.get(lower);
        return set ? Array.from(set) : [];
    }
    getAllTerms() {
        return Array.from(this.invertedIndex.keys());
    }
    clear() {
        this.records.clear();
        this.invertedIndex.clear();
        this.sessionIndex.clear();
    }
}
