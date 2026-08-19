import type { AutomationBlueprint, CronJobManifest } from "../../../core/contracts/cron.contracts.js";
/**
 * DeterministicBlueprintCatalog.
 * Absorbed under ADR-016 (AKD-DSO Osmosis Paradigm).
 *
 * Provides typed, parameterized automation blueprint templates with schema-validated
 * slot interpolation and pre-packaged production workflows.
 */
export declare class DeterministicBlueprintCatalog {
    private readonly catalog;
    constructor();
    private registerBuiltinBlueprints;
    registerBlueprint(blueprint: AutomationBlueprint): void;
    getBlueprint(key: string): AutomationBlueprint | undefined;
    listBlueprints(categoryFilter?: string): readonly AutomationBlueprint[];
    /**
     * Validates user-supplied slots and interpolates them safely into a valid CronJobManifest template.
     */
    materializeBlueprint(key: string, jobId: string, slotValues?: Record<string, unknown>): Omit<CronJobManifest, "status" | "totalRuns" | "createdTick">;
    private interpolateTemplate;
}
