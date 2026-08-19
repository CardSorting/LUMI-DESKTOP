import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { ICronScheduler } from "../../../core/contracts/cron.contracts.js";
import { DeterministicBlueprintCatalog } from "./deterministic-blueprint-catalog.js";
/**
 * CronToolSuite.
 * Absorbed under ADR-016 (AKD-DSO Osmosis Paradigm).
 *
 * Model tool suite enabling AI agents to schedule, inspect, trigger, audit,
 * and manage background recurring jobs and automation blueprints deterministically.
 */
export declare class CronToolSuite {
    private readonly scheduler;
    private readonly blueprintCatalog;
    private readonly snapshotManager;
    constructor(scheduler: ICronScheduler, blueprintCatalog?: DeterministicBlueprintCatalog);
    getTools(): ToolDefinition[];
}
