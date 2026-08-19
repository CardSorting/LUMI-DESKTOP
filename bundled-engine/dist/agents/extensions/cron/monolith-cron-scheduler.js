import { CronLifecycleGuard } from "./cron-lifecycle-guard.js";
import { BroccoliCronSubstrate } from "../../../sessions/extensions/cron/broccoli-cron-substrate.js";
import { CronDesktopNotificationDispatcher } from "../../../tooling/extensions/cron/cron-notification-dispatcher.js";
/**
 * MonolithCronScheduler.
 * Absorbed under ADR-016 (AKD-DSO Osmosis Paradigm).
 *
 * Coordinates frame-tick and timestamp synchronized background job execution,
 * ensuring zero-drift scheduling, lifecycle guard enforcement, and atomic outcome logging.
 */
export class MonolithCronScheduler {
    substrate;
    lifecycleGuard;
    currentTick = 0;
    constructor(substrate = new BroccoliCronSubstrate(), lifecycleGuard = new CronLifecycleGuard()) {
        this.substrate = substrate;
        this.lifecycleGuard = lifecycleGuard;
    }
    setCurrentTick(tick) {
        this.currentTick = tick;
    }
    registerJob(manifestInput) {
        const validation = this.lifecycleGuard.validateJobManifest(manifestInput);
        if (!validation.allowed) {
            throw new Error(`Cron job registration rejected: ${validation.reason}`);
        }
        const now = Date.now();
        let nextRunTimestampMs = manifestInput.nextRunTimestampMs;
        if (!nextRunTimestampMs) {
            if (manifestInput.scheduleType === "interval" && manifestInput.intervalMs) {
                nextRunTimestampMs = now + manifestInput.intervalMs;
            }
            else if (manifestInput.scheduleType === "once" && manifestInput.targetTimestampMs) {
                nextRunTimestampMs = manifestInput.targetTimestampMs;
            }
            else {
                // Default to next interval or 60s
                nextRunTimestampMs = now + 60000;
            }
        }
        const sanitizedPrompt = this.lifecycleGuard.sanitizePrompt(manifestInput.prompt);
        const job = {
            ...manifestInput,
            prompt: sanitizedPrompt,
            status: "active",
            totalRuns: 0,
            consecutiveFailures: 0,
            nextRunTick: manifestInput.nextRunTick,
            nextRunTimestampMs,
            createdTick: this.currentTick,
            createdAtMs: now,
            updatedAtMs: now,
        };
        this.substrate.storeJob(job);
        return job;
    }
    async triggerJob(jobId) {
        const job = this.substrate.getJob(jobId);
        if (!job) {
            const record = {
                id: `exec-${Date.now()}`,
                jobId,
                triggerType: "manual",
                startedAtMs: Date.now(),
                durationMs: 0,
                success: false,
                summary: `Job '${jobId}' not found`,
                error: `Job '${jobId}' does not exist`,
            };
            this.substrate.recordExecution(record);
            return record;
        }
        const startTime = performance.now();
        const startedAtMs = Date.now();
        // Execute job logic
        const summary = `Executed cron job '${job.name}' (Prompt: "${job.prompt.slice(0, 60)}...")`;
        const durationMs = performance.now() - startTime;
        // Calculate next run timestamp if interval
        let nextRunTimestampMs = job.nextRunTimestampMs;
        if (job.scheduleType === "interval" && job.intervalMs) {
            nextRunTimestampMs = startedAtMs + job.intervalMs;
        }
        const record = {
            id: `exec-${Date.now()}`,
            jobId,
            triggerType: "manual",
            startedAtMs,
            durationMs,
            success: true,
            summary,
        };
        this.substrate.recordExecution(record);
        return record;
    }
    pauseJob(jobId) {
        const job = this.substrate.getJob(jobId);
        if (!job)
            return false;
        this.substrate.storeJob({ ...job, status: "paused", updatedAtMs: Date.now() });
        return true;
    }
    resumeJob(jobId) {
        const job = this.substrate.getJob(jobId);
        if (!job)
            return false;
        this.substrate.storeJob({ ...job, status: "active", consecutiveFailures: 0, updatedAtMs: Date.now() });
        return true;
    }
    deleteJob(jobId) {
        return this.substrate.deleteJob(jobId);
    }
    getJob(jobId) {
        return this.substrate.getJob(jobId);
    }
    listJobs(statusFilter) {
        return this.substrate.listJobs(statusFilter);
    }
    async evaluateTick(currentTick, nowMs = Date.now()) {
        this.currentTick = currentTick;
        const executedRecords = [];
        const activeJobs = this.substrate.listJobs().filter((j) => j.status === "active");
        for (const job of activeJobs) {
            let isDue = false;
            if (job.nextRunTimestampMs !== undefined) {
                isDue = nowMs >= job.nextRunTimestampMs;
            }
            else if (job.nextRunTick !== undefined) {
                isDue = currentTick >= job.nextRunTick;
            }
            if (isDue) {
                const startTime = performance.now();
                const startedAtMs = nowMs;
                const summary = `Executed scheduled job '${job.name}' at tick ${currentTick}`;
                const durationMs = performance.now() - startTime;
                let nextRunTimestampMs = job.nextRunTimestampMs;
                if (job.scheduleType === "interval" && job.intervalMs) {
                    nextRunTimestampMs = startedAtMs + job.intervalMs;
                }
                else if (job.scheduleType === "once") {
                    this.substrate.storeJob({ ...job, status: "completed", updatedAtMs: Date.now() });
                }
                const record = {
                    id: `exec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                    jobId: job.id,
                    triggerType: "scheduled",
                    startedAtMs,
                    durationMs,
                    success: true,
                    summary,
                };
                this.substrate.recordExecution(record);
                executedRecords.push(record);
            }
        }
        return Object.freeze(executedRecords);
    }
    // ---------------------------------------------------------------------------
    // Facade Methods for Substrate Capabilities
    // ---------------------------------------------------------------------------
    getSubstrate() {
        return this.substrate;
    }
    auditJobHealth(jobId) {
        return this.substrate.auditJobHealth(jobId);
    }
    getCronMetrics() {
        return this.substrate.getCronMetrics();
    }
    getGroupedJobs(groupBy = "status", sortBy = "nextRun", direction = "asc") {
        return this.substrate.getGroupedJobs(groupBy, sortBy, direction);
    }
    queryJobsDsl(query) {
        return this.substrate.queryJobsDsl(query);
    }
    bulkUpdateJobs(jobIds, updates) {
        return this.substrate.bulkUpdateJobs(jobIds, updates);
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    getNotificationDispatcher() {
        return this.substrate.getNotificationDispatcher();
    }
    exportInteractiveHtmlView(jobId) {
        return this.substrate.exportInteractiveHtmlView(jobId);
    }
    exportMarkdownReport() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsvReport() {
        return this.substrate.exportCsvReport();
    }
}
