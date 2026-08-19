import type { CronJobManifest } from "../../../core/contracts/cron.contracts.js";
/**
 * CronLifecycleGuard.
 * Absorbed under ADR-016 (AKD-DSO Osmosis Paradigm).
 *
 * Enforces schedule validity, blocks destructive process kill injections,
 * and defends against recursive self-scheduling loops in cron jobs.
 */
export declare class CronLifecycleGuard {
    private readonly destructiveCommands;
    private readonly recursiveCronTools;
    /**
     * Validates whether a cron job manifest can be safely registered.
     */
    validateJobManifest(manifest: Omit<CronJobManifest, "status" | "totalRuns" | "createdTick">): {
        allowed: boolean;
        reason?: string;
    };
    /**
     * Sanitizes prompt text to eliminate control characters.
     */
    sanitizePrompt(prompt: string): string;
}
