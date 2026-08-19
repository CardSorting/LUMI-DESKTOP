export interface SubsystemHealthStatus {
    subsystem: string;
    healthy: boolean;
    checkedAt: number;
    details?: string;
}
export interface AggregateHealthReport {
    timestamp: number;
    totalSubsystems: number;
    healthyCount: number;
    overallStatus: "OPTIMAL" | "DEGRADED" | "UNHEALTHY";
    statuses: SubsystemHealthStatus[];
}
/**
 * Pass 101: System Health Aggregator
 * Ingests subsystem diagnostic aggregation & multi-component integrity synthesis concepts from `packages/coding-agent/src/core/health.ts` and `packages/utils`.
 * Synthesizes health telemetry across agents, sessions, and tooling subsystems.
 */
export declare class SystemHealthAggregator {
    private healthCheckers;
    constructor();
    registerHealthCheck(subsystem: string, checkFn: () => boolean): void;
    aggregateHealth(): AggregateHealthReport;
    getOverallStatus(): "OPTIMAL" | "DEGRADED" | "UNHEALTHY";
}
