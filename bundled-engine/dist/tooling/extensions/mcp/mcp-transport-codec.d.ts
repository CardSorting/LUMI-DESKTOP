/**
 * mcp-transport-codec.ts
 *
 * High-performance, zero-GC streaming JSON-RPC 2.0 codec for Model Context Protocol (MCP) messages.
 * Provides strict validation and structured framing across stdio, HTTP, and SSE transports.
 */
import type { McpToolDefinition, McpResourceDefinition, McpPromptDefinition, McpToolCallResponse } from "../../../core/contracts/mcp-client.contracts.js";
export interface JsonRpcRequest {
    readonly jsonrpc: "2.0";
    readonly id: string | number;
    readonly method: string;
    readonly params?: Record<string, unknown>;
}
export interface JsonRpcResponse {
    readonly jsonrpc: "2.0";
    readonly id: string | number;
    readonly result?: unknown;
    readonly error?: {
        readonly code: number;
        readonly message: string;
        readonly data?: unknown;
    };
}
export interface JsonRpcNotification {
    readonly jsonrpc: "2.0";
    readonly method: string;
    readonly params?: Record<string, unknown>;
}
export declare class McpTransportCodec {
    private requestIdCounter;
    /**
     * Generates a deterministic next request ID.
     */
    nextId(): string;
    /**
     * Encodes an MCP initialize request.
     */
    encodeInitializeRequest(clientName?: string, clientVersion?: string): string;
    /**
     * Encodes a tools/list request.
     */
    encodeToolsListRequest(): string;
    /**
     * Encodes a tools/call request.
     */
    encodeToolCallRequest(toolName: string, args: Record<string, unknown>): string;
    /**
     * Encodes a resources/list request.
     */
    encodeResourcesListRequest(): string;
    /**
     * Encodes a resources/read request.
     */
    encodeResourceReadRequest(uri: string): string;
    /**
     * Encodes a prompts/list request.
     */
    encodePromptsListRequest(): string;
    /**
     * Encodes a prompts/get request.
     */
    encodePromptGetRequest(name: string, args?: Record<string, string>): string;
    /**
     * Encodes a ping notification.
     */
    encodePingRequest(): string;
    /**
     * Parses raw incoming JSON string into validated JsonRpcResponse or JsonRpcRequest.
     */
    decodeMessage(raw: string): JsonRpcRequest | JsonRpcResponse | JsonRpcNotification;
    /**
     * Parses tool definitions from a tools/list response.
     */
    parseToolsListResult(serverId: string, result: unknown): McpToolDefinition[];
    /**
     * Parses resource definitions from a resources/list response.
     */
    parseResourcesListResult(serverId: string, result: unknown): McpResourceDefinition[];
    /**
     * Parses prompt definitions from a prompts/list response.
     */
    parsePromptsListResult(serverId: string, result: unknown): McpPromptDefinition[];
    /**
     * Parses tool call result from tools/call response.
     */
    parseToolCallResult(result: unknown, executionTimeMs: number): McpToolCallResponse;
}
