/**
 * broccoli-mcp-substrate.ts
 *
 * In-memory zero-GC Broccolidb storage layer for MCP servers, tools, resources, and prompt definitions.
 */
import type { McpServerConfig, McpServerStatus, McpToolDefinition, McpResourceDefinition, McpPromptDefinition, McpSessionSnapshot } from "../../../core/contracts/mcp-client.contracts.js";
export declare class BroccoliMcpSubstrate {
    private readonly servers;
    private readonly statuses;
    private readonly tools;
    private readonly resources;
    private readonly prompts;
    private activeRequests;
    /**
     * Registers or updates an MCP server configuration.
     */
    setServer(config: McpServerConfig): void;
    /**
     * Updates server runtime status.
     */
    updateStatus(id: string, partial: Partial<McpServerStatus>): void;
    /**
     * Gets server config by ID.
     */
    getServer(id: string): McpServerConfig | undefined;
    /**
     * Gets server status by ID.
     */
    getStatus(id: string): McpServerStatus | undefined;
    /**
     * Lists all server configurations.
     */
    listServers(): McpServerConfig[];
    /**
     * Lists all server statuses.
     */
    listStatuses(): McpServerStatus[];
    /**
     * Stores discovered tools for a given server.
     */
    setToolsForServer(serverId: string, newTools: McpToolDefinition[]): void;
    /**
     * Gets a tool by qualified name (mcp__<serverId>__<toolName>) or local name.
     */
    getTool(qualifiedOrLocalName: string): McpToolDefinition | undefined;
    /**
     * Lists all registered tools across all servers.
     */
    listTools(): McpToolDefinition[];
    /**
     * Stores discovered resources for a given server.
     */
    setResourcesForServer(serverId: string, newResources: McpResourceDefinition[]): void;
    /**
     * Lists all resources across all servers.
     */
    listResources(): McpResourceDefinition[];
    /**
     * Stores discovered prompts for a given server.
     */
    setPromptsForServer(serverId: string, newPrompts: McpPromptDefinition[]): void;
    /**
     * Lists all prompts across all servers.
     */
    listPrompts(): McpPromptDefinition[];
    /**
     * Tracks call outcome metrics.
     */
    recordCall(serverId: string, success: boolean): void;
    incrementActiveRequests(): void;
    decrementActiveRequests(): void;
    getActiveRequestsCount(): number;
    /**
     * Clears all state.
     */
    clear(): void;
    /**
     * Exports full session state snapshot.
     */
    createSnapshot(): McpSessionSnapshot;
    /**
     * Restores state from a snapshot.
     */
    restoreSnapshot(snapshot: McpSessionSnapshot): void;
}
