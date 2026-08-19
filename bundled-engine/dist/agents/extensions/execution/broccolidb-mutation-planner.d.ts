/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 143: Zero-Dependency Broccoli Mutation Planner
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/orchestration/MutationPlanner.ts).
 * Constructs repair mutation step sequences (planFromAudit), calculates aggregate plan risk (maxRisk),
 * and assigns required verification commands without third-party libraries. Zero external npm dependencies.
 */
import { BroccoliApprovalPolicyEngine, type ApprovalPolicy, type RepairRiskLevel } from "../../../tooling/extensions/permissions/broccolidb-approval-policy.js";
import type { MutationPlan, RepairDirective } from "./broccolidb-repair-executor.js";
import { BroccoliSideQueryService } from "./broccolidb-side-query.js";
import { BroccoliPlanModeEnforcer } from "./broccolidb-plan-enforcer.js";
import { BroccoliJoyZoningModuleDecomposer } from "../../../tooling/extensions/permissions/broccolidb-module-decomposer.js";
export declare class BroccoliMutationPlanner {
    private readonly policyEngine;
    readonly sideQuery: BroccoliSideQueryService;
    readonly planEnforcer: BroccoliPlanModeEnforcer;
    readonly decomposer: BroccoliJoyZoningModuleDecomposer;
    constructor(policyEngine?: BroccoliApprovalPolicyEngine, workspaceRoot?: string);
    /**
     * Computes the maximum risk level across a set of repair directives.
     */
    maxRisk(levels: RepairRiskLevel[]): RepairRiskLevel;
    /**
     * Plans a structured mutation sequence from audit report directives.
     */
    planFromAudit(params: {
        sessionId: string;
        directives: RepairDirective[];
        policy: ApprovalPolicy;
        correlationId?: string;
    }): MutationPlan;
}
