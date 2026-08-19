import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { IBroccoliSearchSubstrate, IDeterministicSessionSearchEngine } from "../../../core/contracts/search.contracts.js";
/**
 * Model-Facing Tool Suite for Session Search & Inverted-Index Queries.
 */
export declare class SearchToolSuite {
    private readonly searchEngine;
    private readonly substrate;
    constructor(searchEngine: IDeterministicSessionSearchEngine, substrate: IBroccoliSearchSubstrate);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        result?: unknown;
        error?: string;
        executionTimeMs: number;
    }>;
}
