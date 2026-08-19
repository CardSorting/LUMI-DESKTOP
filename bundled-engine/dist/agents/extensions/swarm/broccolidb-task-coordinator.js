/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 152: Zero-Dependency Broccoli Task Coordinator
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/CoordinatorService.ts).
 * Orchestrates multi-worker software engineering tasks across subagents, tracking worker heartbeats,
 * active worker processes, and worker lease expiration. Zero external npm dependencies.
 */
import { randomUUID } from "node:crypto";
export class BroccoliTaskCoordinator {
    activeWorkers = new Map();
    taskToWorker = new Map();
    heartbeatInterval = null;
    heartbeatTimeoutMs;
    constructor(heartbeatTimeoutMs = 30_000) {
        this.heartbeatTimeoutMs = heartbeatTimeoutMs;
    }
    /**
     * Starts background worker heartbeat monitoring.
     */
    startMonitoring(checkIntervalMs = 10_000) {
        if (this.heartbeatInterval)
            return;
        this.heartbeatInterval = setInterval(() => {
            this.monitorHeartbeats();
        }, checkIntervalMs);
        this.heartbeatInterval.unref();
    }
    /**
     * Stops background worker heartbeat monitoring.
     */
    stopMonitoring() {
        if (this.heartbeatInterval) {
            clearInterval(this.heartbeatInterval);
            this.heartbeatInterval = null;
        }
    }
    /**
     * Dispatches a new task to a registered subagent worker.
     */
    dispatchTask(taskId, workerId = randomUUID()) {
        const worker = {
            workerId,
            taskId,
            lastHeartbeat: Date.now(),
            status: "running",
        };
        this.activeWorkers.set(workerId, worker);
        this.taskToWorker.set(taskId, workerId);
        return worker;
    }
    /**
     * Records a heartbeat ping from an active worker process.
     */
    recordHeartbeat(workerId) {
        const worker = this.activeWorkers.get(workerId);
        if (!worker)
            return false;
        worker.lastHeartbeat = Date.now();
        return true;
    }
    /**
     * Checks for and prunes stale workers that haven't sent a heartbeat within the timeout window.
     */
    monitorHeartbeats() {
        const now = Date.now();
        const staleWorkerIds = [];
        for (const [workerId, worker] of this.activeWorkers.entries()) {
            if (now - worker.lastHeartbeat > this.heartbeatTimeoutMs) {
                worker.status = "failed";
                staleWorkerIds.push(workerId);
                this.activeWorkers.delete(workerId);
                this.taskToWorker.delete(worker.taskId);
            }
        }
        return staleWorkerIds;
    }
    /**
     * Returns health status metrics for the task coordinator.
     */
    getStatus() {
        const now = Date.now();
        let staleCount = 0;
        for (const worker of this.activeWorkers.values()) {
            if (now - worker.lastHeartbeat > this.heartbeatTimeoutMs) {
                staleCount++;
            }
        }
        return {
            activeWorkersCount: this.activeWorkers.size,
            monitoredTasksCount: this.taskToWorker.size,
            staleWorkersCount: staleCount,
        };
    }
}
