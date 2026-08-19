import type { CronExecutionRecord, CronJobManifest, CronJobStatus } from "../../../core/contracts/cron.contracts.js";
/**
 * AnchoredCronJobManager.
 * Absorbed under ADR-016 (AKD-DSO Osmosis Paradigm).
 *
 * Coordinates in-memory cron job manifest records, execution histories,
 * and state transitions with bounded ring buffer audit trails.
 */
export declare class AnchoredCronJobManager {
    private readonly jobs;
    private readonly executionHistory;
    private readonly maxHistoryLimit;
    storeJob(job: CronJobManifest): void;
    getJob(jobId: string): CronJobManifest | undefined;
    deleteJob(jobId: string): boolean;
    updateJobStatus(jobId: string, status: CronJobStatus): boolean;
    updateJobRunOutcome(jobId: string, outcome: {
        success: boolean;
        timestampMs: number;
        durationMs: number;
        summary: string;
        error?: string;
    }, nextRunTimestampMs?: number): boolean;
    listJobs(statusFilter?: CronJobStatus): readonly CronJobManifest[];
    recordExecution(record: CronExecutionRecord): void;
    getExecutionHistory(jobId?: string, limit?: number): readonly CronExecutionRecord[];
    clear(): void;
    getJobCount(): number;
}
