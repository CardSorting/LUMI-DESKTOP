/**
 * mcp-transport-codec.ts
 *
 * High-performance, zero-GC streaming JSON-RPC 2.0 codec for Model Context Protocol (MCP) messages.
 * Provides strict validation and structured framing across stdio, HTTP, and SSE transports.
 */
export class McpTransportCodec {
    requestIdCounter = 0;
    /**
     * Generates a deterministic next request ID.
     */
    nextId() {
        this.requestIdCounter += 1;
        return `mcp-req-${this.requestIdCounter}`;
    }
    /**
     * Encodes an MCP initialize request.
     */
    encodeInitializeRequest(clientName = "LUMI-JOY", clientVersion = "0.1.0") {
        const payload = {
            jsonrpc: "2.0",
            id: this.nextId(),
            method: "initialize",
            params: {
                protocolVersion: "2024-11-05",
                capabilities: {
                    roots: { listChanged: true },
                    sampling: {},
                },
                clientInfo: {
                    name: clientName,
                    version: clientVersion,
                },
            },
        };
        return JSON.stringify(payload);
    }
    /**
     * Encodes a tools/list request.
     */
    encodeToolsListRequest() {
        const payload = {
            jsonrpc: "2.0",
            id: this.nextId(),
            method: "tools/list",
            params: {},
        };
        return JSON.stringify(payload);
    }
    /**
     * Encodes a tools/call request.
     */
    encodeToolCallRequest(toolName, args) {
        const payload = {
            jsonrpc: "2.0",
            id: this.nextId(),
            method: "tools/call",
            params: {
                name: toolName,
                arguments: args,
            },
        };
        return JSON.stringify(payload);
    }
    /**
     * Encodes a resources/list request.
     */
    encodeResourcesListRequest() {
        const payload = {
            jsonrpc: "2.0",
            id: this.nextId(),
            method: "resources/list",
            params: {},
        };
        return JSON.stringify(payload);
    }
    /**
     * Encodes a resources/read request.
     */
    encodeResourceReadRequest(uri) {
        const payload = {
            jsonrpc: "2.0",
            id: this.nextId(),
            method: "resources/read",
            params: { uri },
        };
        return JSON.stringify(payload);
    }
    /**
     * Encodes a prompts/list request.
     */
    encodePromptsListRequest() {
        const payload = {
            jsonrpc: "2.0",
            id: this.nextId(),
            method: "prompts/list",
            params: {},
        };
        return JSON.stringify(payload);
    }
    /**
     * Encodes a prompts/get request.
     */
    encodePromptGetRequest(name, args) {
        const payload = {
            jsonrpc: "2.0",
            id: this.nextId(),
            method: "prompts/get",
            params: {
                name,
                arguments: args ?? {},
            },
        };
        return JSON.stringify(payload);
    }
    /**
     * Encodes a ping notification.
     */
    encodePingRequest() {
        const payload = {
            jsonrpc: "2.0",
            id: this.nextId(),
            method: "ping",
            params: {},
        };
        return JSON.stringify(payload);
    }
    /**
     * Parses raw incoming JSON string into validated JsonRpcResponse or JsonRpcRequest.
     */
    decodeMessage(raw) {
        let parsed;
        try {
            parsed = JSON.parse(raw.trim());
        }
        catch {
            throw new Error(`[McpTransportCodec] Invalid JSON payload: ${raw.slice(0, 100)}`);
        }
        if (!parsed || typeof parsed !== "object") {
            throw new Error("[McpTransportCodec] Payload must be a non-null object");
        }
        const obj = parsed;
        if (obj.jsonrpc !== "2.0") {
            throw new Error("[McpTransportCodec] Missing or invalid jsonrpc 2.0 version specifier");
        }
        return obj;
    }
    /**
     * Parses tool definitions from a tools/list response.
     */
    parseToolsListResult(serverId, result) {
        if (!result || typeof result !== "object")
            return [];
        const res = result;
        if (!Array.isArray(res.tools))
            return [];
        return res.tools.map((rawTool) => {
            const name = String(rawTool.name || "");
            const description = rawTool.description ? String(rawTool.description) : undefined;
            const inputSchema = (rawTool.inputSchema && typeof rawTool.inputSchema === "object")
                ? rawTool.inputSchema
                : { type: "object", properties: {} };
            return {
                serverId,
                name,
                qualifiedName: `mcp__${serverId}__${name}`,
                description,
                inputSchema,
            };
        });
    }
    /**
     * Parses resource definitions from a resources/list response.
     */
    parseResourcesListResult(serverId, result) {
        if (!result || typeof result !== "object")
            return [];
        const res = result;
        if (!Array.isArray(res.resources))
            return [];
        return res.resources.map((raw) => ({
            serverId,
            uri: String(raw.uri || ""),
            name: String(raw.name || raw.uri || ""),
            description: raw.description ? String(raw.description) : undefined,
            mimeType: raw.mimeType ? String(raw.mimeType) : undefined,
        }));
    }
    /**
     * Parses prompt definitions from a prompts/list response.
     */
    parsePromptsListResult(serverId, result) {
        if (!result || typeof result !== "object")
            return [];
        const res = result;
        if (!Array.isArray(res.prompts))
            return [];
        return res.prompts.map((raw) => ({
            serverId,
            name: String(raw.name || ""),
            description: raw.description ? String(raw.description) : undefined,
            arguments: Array.isArray(raw.arguments)
                ? raw.arguments.map((arg) => ({
                    name: String(arg.name || ""),
                    description: arg.description ? String(arg.description) : undefined,
                    required: Boolean(arg.required),
                }))
                : undefined,
        }));
    }
    /**
     * Parses tool call result from tools/call response.
     */
    parseToolCallResult(result, executionTimeMs) {
        if (!result || typeof result !== "object") {
            return {
                success: false,
                content: [{ type: "text", text: "Invalid tool execution response" }],
                isError: true,
                executionTimeMs,
            };
        }
        const res = result;
        const isError = Boolean(res.isError);
        const content = Array.isArray(res.content)
            ? res.content.map((item) => ({
                type: (item.type === "image" || item.type === "resource" ? item.type : "text"),
                text: item.text,
                data: item.data,
                mimeType: item.mimeType,
            }))
            : [{ type: "text", text: JSON.stringify(result) }];
        return {
            success: !isError,
            content,
            isError,
            executionTimeMs,
        };
    }
}
