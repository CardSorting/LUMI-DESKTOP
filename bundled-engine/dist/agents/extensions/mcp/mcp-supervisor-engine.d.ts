/**
 * mcp-supervisor-engine.ts
 *
 * Master MCP Client Supervisor Engine.
 * Manages MCP server lifecycle, dynamic tool/resource/prompt discovery, namespaced tool dispatch,
 * security scrubbing, sampling rate governance, and frame-level state integration.
 */
import type { McpServerConfig, McpToolCallResponse } from "../../../core/contracts/mcp-client.contracts.js";
import { McpTransportCodec } from "../../../tooling/extensions/mcp/mcp-transport-codec.js";
import { McpSecurityScrubber } from "../../../tooling/extensions/mcp/mcp-security-scrubber.js";
import { BroccoliMcpSubstrate } from "../../../sessions/extensions/mcp/broccoli-mcp-substrate.js";
export type McpCustomTransportHandler = (serverId: string, requestPayload: string) => Promise<string>;
export declare class McpSupervisorEngine {
    private readonly substrate;
    private readonly codec;
    private readonly scrubber;
    private readonly customHandlers;
    constructor(substrate: BroccoliMcpSubstrate, codec: McpTransportCodec, scrubber: McpSecurityScrubber);
    /**
     * Registers a new MCP server configuration.
     */
    registerServer(config: McpServerConfig): void;
    /**
     * Unregisters an MCP server and removes its tools.
     */
    unregisterServer(serverId: string): void;
    /**
     * Attaches an in-process or mock transport handler for testing or custom bridge transports.
     */
    setCustomTransportHandler(serverId: string, handler: McpCustomTransportHandler): void;
    /**
     * Connects to an MCP server, performs handshake/initialize, and discovers tools/resources/prompts.
     */
    connectServer(serverId: string): Promise<boolean>;
    /**
     * Calls an MCP tool by qualified name or serverId + toolName.
     */
    callTool(qualifiedOrLocalName: string, args: Record<string, unknown>, explicitServerId?: string): Promise<McpToolCallResponse>;
    /**
     * Reads a resource from an MCP server.
     */
    readResource(serverId: string, uri: string): Promise<string>;
    /**
     * Gets a prompt from an MCP server.
     */
    getPrompt(serverId: string, promptName: string, args?: Record<string, string>): Promise<string>;
    /**
     * Formats all discovered tools into OpenAI model function tool schemas.
     */
    getModelToolSchemas(): Array<{
        type: "function";
        function: {
            name: string;
            description?: string;
            parameters: Record<string, unknown>;
        };
    }>;
    /**
     * Sends raw JSON-RPC payload to the server handler.
     */
    private sendPayload;
}
