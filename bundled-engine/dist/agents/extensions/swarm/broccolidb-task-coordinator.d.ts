/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 152: Zero-Dependency Broccoli Task Coordinator
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/CoordinatorService.ts).
 * Orchestrates multi-worker software engineering tasks across subagents, tracking worker heartbeats,
 * active worker processes, and worker lease expiration. Zero external npm dependencies.
 */
export interface ActiveWorkerRecord {
    workerId: string;
    taskId: string;
    lastHeartbeat: number;
    status: "idle" | "running" | "completed" | "failed";
}
export interface TaskCoordinatorStatus {
    activeWorkersCount: number;
    monitoredTasksCount: number;
    staleWorkersCount: number;
}
export declare class BroccoliTaskCoordinator {
    private readonly activeWorkers;
    private readonly taskToWorker;
    private heartbeatInterval;
    private readonly heartbeatTimeoutMs;
    constructor(heartbeatTimeoutMs?: number);
    /**
     * Starts background worker heartbeat monitoring.
     */
    startMonitoring(checkIntervalMs?: number): void;
    /**
     * Stops background worker heartbeat monitoring.
     */
    stopMonitoring(): void;
    /**
     * Dispatches a new task to a registered subagent worker.
     */
    dispatchTask(taskId: string, workerId?: string): ActiveWorkerRecord;
    /**
     * Records a heartbeat ping from an active worker process.
     */
    recordHeartbeat(workerId: string): boolean;
    /**
     * Checks for and prunes stale workers that haven't sent a heartbeat within the timeout window.
     */
    monitorHeartbeats(): string[];
    /**
     * Returns health status metrics for the task coordinator.
     */
    getStatus(): TaskCoordinatorStatus;
}
