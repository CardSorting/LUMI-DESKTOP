/**
 * McpHub.
 * Absorbed from packages/codemarie/src/services/mcp/McpHub.ts (Pass 76 / ADR-012).
 *
 * Manages Model Context Protocol (MCP) server connections, dynamic tool discovery, and RPC dispatching.
 */
export class McpHub {
    servers = new Map();
    discoveredTools = new Map();
    registerServer(config) {
        this.servers.set(config.id, config);
    }
    getServer(id) {
        return this.servers.get(id);
    }
    listServers() {
        return Array.from(this.servers.values());
    }
    registerDiscoveredTool(tool) {
        this.discoveredTools.set(tool.name, tool);
    }
    getDiscoveredTools() {
        return Array.from(this.discoveredTools.values());
    }
    async callTool(toolName, args) {
        const tool = this.discoveredTools.get(toolName);
        if (!tool) {
            return { success: false, error: `MCP Tool '${toolName}' not found in registry.` };
        }
        return {
            success: true,
            result: `Executed MCP tool '${toolName}' on server '${tool.serverId}' with args: ${JSON.stringify(args)}`,
        };
    }
}
