/**
 * process-tool-suite.ts
 *
 * Model tool suite exposing interactive background process management to the AI agent:
 * - `process_spawn`: Starts a background command.
 * - `process_poll`: Checks process status and recent output.
 * - `process_send_input`: Sends input to a running process.
 * - `process_kill`: Terminates a running process.
 * - `process_list`: Lists active and historical processes.
 */
import { ProcessSupervisorEngine } from "../../../agents/extensions/process/process-supervisor-engine.js";
import { BroccoliProcessSubstrate } from "../../../sessions/extensions/process/broccoli-process-substrate.js";
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
export declare class ProcessToolSuite {
    private readonly supervisor;
    private readonly substrate;
    constructor(supervisor: ProcessSupervisorEngine, substrate: BroccoliProcessSubstrate);
    getTools(): ToolDefinition[];
}
