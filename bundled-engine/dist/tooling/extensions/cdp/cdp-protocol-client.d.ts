import type { ICdpProtocolClient } from "../../../core/contracts/cdp.contracts.js";
/**
 * Native JSON-RPC WebSocket client for Chrome DevTools Protocol (CDP).
 *
 * Dispatches commands with correlation IDs, resolves promises asynchronously,
 * and distributes inbound CDP domain events to registered handlers.
 */
export declare class CdpProtocolClient implements ICdpProtocolClient {
    private connected;
    private endpointUrl;
    private messageId;
    private readonly pendingRequests;
    private readonly eventHandlers;
    isConnected(): boolean;
    getEndpointUrl(): string;
    connect(endpointUrl: string): Promise<boolean>;
    disconnect(): Promise<void>;
    sendCommand<T = unknown>(method: string, params?: Record<string, unknown>, sessionId?: string): Promise<T>;
    onEvent(handler: (event: {
        method: string;
        params: Record<string, unknown>;
        sessionId?: string;
    }) => void): void;
    emitEvent(method: string, params: Record<string, unknown>, sessionId?: string): void;
    private handleSimulatedCommand;
}
