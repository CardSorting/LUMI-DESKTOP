/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 166: Zero-Dependency Broccoli Workspace Architecture Profiler
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/WorkspaceArchitectureProfile.ts.
 * Detects workspace architectural mode (joy-zoning vs workspace-native vs greenfield), calculates canonical layer tag compliance scores,
 * and enforces Joy-Zoning steering thresholds (maxFunctionLines, maxClassMethods). Zero external npm dependencies.
 */
import { BroccoliJoyZoningEngine, type JoyLayer } from "./broccolidb-joy-zoning.js";
import { BroccoliIntegrityOptimizer } from "./broccolidb-integrity-optimizer.js";
export type WorkspaceArchitectureMode = "greenfield" | "joy-zoning" | "workspace-native";
export interface JoyZoningSteeringThresholds {
    maxFunctionLines: number;
    minBoundaryLines: number;
    maxClassMethods: number;
}
export interface WorkspaceArchitectureProfileResult {
    mode: WorkspaceArchitectureMode;
    tagComplianceScore: number;
    layerDistribution: Record<JoyLayer, number>;
    steeringThresholds: JoyZoningSteeringThresholds;
    reason: string;
}
export declare const DEFAULT_JOY_ZONING_STEERING_THRESHOLDS: JoyZoningSteeringThresholds;
export declare class BroccoliWorkspaceArchitectureProfiler {
    private readonly joyEngine;
    readonly optimizer: BroccoliIntegrityOptimizer;
    constructor(joyEngine?: BroccoliJoyZoningEngine);
    /**
     * Evaluates a collection of workspace files and calculates Joy-Zoning architecture profile.
     */
    detectProfile(files: {
        path: string;
        content?: string;
    }[]): WorkspaceArchitectureProfileResult;
}
