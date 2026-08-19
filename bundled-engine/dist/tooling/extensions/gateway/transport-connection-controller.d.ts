export type ConnectionState = "disconnected" | "connecting" | "connected" | "reconnecting" | "failed";
export interface ConnectionHealth {
    state: ConnectionState;
    lastPingMs: number;
    reconnectAttempts: number;
    consecutiveFailures: number;
    isHealthy: boolean;
}
/**
 * TransportConnectionController.
 * Absorbed from packages/client/src/connection.ts (Pass 34 / ADR-012).
 *
 * Manages client-server transport connection state machine, heartbeat pings,
 * circuit breaker health states, and exponential reconnect policies for brittle links.
 */
export declare class TransportConnectionController {
    private state;
    private lastPingMs;
    private reconnectAttempts;
    private consecutiveFailures;
    connect(): void;
    disconnect(): void;
    ping(): boolean;
    recordFailure(reason?: string): ConnectionState;
    attemptReconnect(): boolean;
    isHealthy(): boolean;
    getHealth(): ConnectionHealth;
}
