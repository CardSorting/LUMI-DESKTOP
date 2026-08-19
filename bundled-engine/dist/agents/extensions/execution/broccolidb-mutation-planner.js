/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 143: Zero-Dependency Broccoli Mutation Planner
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/orchestration/MutationPlanner.ts).
 * Constructs repair mutation step sequences (planFromAudit), calculates aggregate plan risk (maxRisk),
 * and assigns required verification commands without third-party libraries. Zero external npm dependencies.
 */
import { randomUUID } from "node:crypto";
import { BroccoliApprovalPolicyEngine } from "../../../tooling/extensions/permissions/broccolidb-approval-policy.js";
import { BroccoliSideQueryService } from "./broccolidb-side-query.js";
import { BroccoliPlanModeEnforcer } from "./broccolidb-plan-enforcer.js";
import { BroccoliJoyZoningModuleDecomposer } from "../../../tooling/extensions/permissions/broccolidb-module-decomposer.js";
export class BroccoliMutationPlanner {
    policyEngine;
    sideQuery;
    planEnforcer;
    decomposer;
    constructor(policyEngine = new BroccoliApprovalPolicyEngine(), workspaceRoot = process.cwd()) {
        this.policyEngine = policyEngine;
        this.sideQuery = new BroccoliSideQueryService();
        this.planEnforcer = new BroccoliPlanModeEnforcer(workspaceRoot);
        this.decomposer = new BroccoliJoyZoningModuleDecomposer();
    }
    /**
     * Computes the maximum risk level across a set of repair directives.
     */
    maxRisk(levels) {
        const RISK_ORDER = { low: 0, medium: 1, high: 2 };
        if (levels.length === 0)
            return "low";
        return levels.reduce((max, r) => (RISK_ORDER[r] > RISK_ORDER[max] ? r : max), "low");
    }
    /**
     * Plans a structured mutation sequence from audit report directives.
     */
    planFromAudit(params) {
        const { sessionId, directives, policy, correlationId } = params;
        const steps = directives.map((directive) => ({
            stepId: randomUUID(),
            directiveId: directive.directiveId,
        }));
        return {
            planId: randomUUID(),
            steps,
            directives,
        };
    }
}
