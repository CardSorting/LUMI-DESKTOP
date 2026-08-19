export interface McpServerConfig {
    id: string;
    name: string;
    command: string;
    args: string[];
    env?: Record<string, string>;
}
export interface McpDiscoveredTool {
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
    serverId: string;
}
/**
 * McpHub.
 * Absorbed from packages/codemarie/src/services/mcp/McpHub.ts (Pass 76 / ADR-012).
 *
 * Manages Model Context Protocol (MCP) server connections, dynamic tool discovery, and RPC dispatching.
 */
export declare class McpHub {
    private readonly servers;
    private readonly discoveredTools;
    registerServer(config: McpServerConfig): void;
    getServer(id: string): McpServerConfig | undefined;
    listServers(): McpServerConfig[];
    registerDiscoveredTool(tool: McpDiscoveredTool): void;
    getDiscoveredTools(): McpDiscoveredTool[];
    callTool(toolName: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        result?: unknown;
        error?: string;
    }>;
}
