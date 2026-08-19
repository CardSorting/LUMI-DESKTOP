export class SessionMemoryStore {
    memories;
    constructor(initialMemories = []) {
        this.memories = new Map();
        for (const mem of initialMemories) {
            this.memories.set(mem.key, mem);
        }
    }
    saveMemory(key, value, category = "fact") {
        const entry = {
            id: `mem-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            key,
            value,
            category,
            timestamp: Date.now(),
        };
        this.memories.set(key, entry);
        return entry;
    }
    getMemory(key) {
        return this.memories.get(key);
    }
    searchMemories(query) {
        const lower = query.toLowerCase();
        return Array.from(this.memories.values()).filter((entry) => entry.key.toLowerCase().includes(lower) ||
            entry.value.toLowerCase().includes(lower) ||
            entry.category.toLowerCase().includes(lower));
    }
    listMemories() {
        return Array.from(this.memories.values());
    }
    deleteMemory(key) {
        return this.memories.delete(key);
    }
    clear() {
        this.memories.clear();
    }
    formatMemoryContext() {
        if (this.memories.size === 0)
            return "";
        const lines = Array.from(this.memories.values()).map((m) => `- [${m.category.toUpperCase()}] ${m.key}: ${m.value}`);
        return lines.join("\n");
    }
}
