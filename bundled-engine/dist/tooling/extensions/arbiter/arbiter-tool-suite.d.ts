/**
 * arbiter-tool-suite.ts
 *
 * Model tool suite exposing security governance & human-in-the-loop approval:
 * - `arbiter_request_approval`: Explicitly requests human authorization.
 * - `arbiter_resolve_approval`: Resolves a pending authorization request.
 * - `arbiter_list_pending`: Lists pending approvals and write-staged artifacts.
 * - `arbiter_estop`: Emergency stop killswitch.
 */
import { InteractiveSecurityArbiter } from "../../../agents/extensions/arbiter/interactive-security-arbiter.js";
import { BroccoliArbiterSubstrate } from "../../../sessions/extensions/arbiter/broccoli-arbiter-substrate.js";
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
export declare class ArbiterToolSuite {
    private readonly arbiter;
    private readonly substrate;
    constructor(arbiter: InteractiveSecurityArbiter, substrate: BroccoliArbiterSubstrate);
    getTools(): ToolDefinition[];
}
