/**
 * mcp-client-tool-suite.ts
 *
 * Model tool suite exposing MCP client supervisory capabilities to the AI agent:
 * - `mcp_list_servers`: Inspects configured MCP servers and tool counts.
 * - `mcp_call_tool`: Invokes a tool on a connected MCP server.
 * - `mcp_read_resource`: Fetches a resource by URI from an MCP server.
 * - `mcp_get_prompt`: Retrieves prompt templates from an MCP server.
 */
import { McpSupervisorEngine } from "../../../agents/extensions/mcp/mcp-supervisor-engine.js";
import { BroccoliMcpSubstrate } from "../../../sessions/extensions/mcp/broccoli-mcp-substrate.js";
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
export declare class McpClientToolSuite {
    private readonly supervisor;
    private readonly substrate;
    constructor(supervisor: McpSupervisorEngine, substrate: BroccoliMcpSubstrate);
    getTools(): ToolDefinition[];
}
