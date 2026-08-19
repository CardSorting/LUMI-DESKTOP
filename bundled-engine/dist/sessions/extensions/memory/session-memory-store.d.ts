export interface MemoryEntry {
    id: string;
    key: string;
    value: string;
    category: "fact" | "rule" | "troubleshooting" | "ki";
    timestamp: number;
}
export declare class SessionMemoryStore {
    private readonly memories;
    constructor(initialMemories?: MemoryEntry[]);
    saveMemory(key: string, value: string, category?: MemoryEntry["category"]): MemoryEntry;
    getMemory(key: string): MemoryEntry | undefined;
    searchMemories(query: string): MemoryEntry[];
    listMemories(): MemoryEntry[];
    deleteMemory(key: string): boolean;
    clear(): void;
    formatMemoryContext(): string;
}
