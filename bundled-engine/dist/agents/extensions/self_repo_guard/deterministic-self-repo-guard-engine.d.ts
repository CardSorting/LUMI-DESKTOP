/**
 * deterministic-self-repo-guard-engine.ts
 *
 * Pure TypeScript deterministic shell command AST parser, working directory context tracker,
 * and self-repository Git mutation firewall (Phase 138 / ADR-114 / Target #71).
 */
import type { GitOperationSafety, SelfRepoGuardConfig, SelfRepoGuardVerdict } from "../../../core/contracts/self-repo-guard.contracts.js";
export declare class DeterministicSelfRepoGuardEngine {
    /**
     * Evaluates a full shell command string against a base cwd and running source root.
     */
    evaluateCommand(command: string, cwd: string, runningSourceRoot: string, config: SelfRepoGuardConfig): SelfRepoGuardVerdict;
    /**
     * Classifies a Git subcommand and argument list.
     */
    classifyGitOperation(subcommand: string, args: readonly string[]): GitOperationSafety;
    private inspectGitCommand;
    private unwrapCommandWrappers;
    private splitCommandChains;
    private tokenizeWords;
    formatVerdict(verdict: SelfRepoGuardVerdict): string;
    formatIncident(incident: {
        incidentId: string;
        command: string;
        reason: string;
    }): string;
}
