/**
 * Persistent Session Goals, Quality Gates, Milestone DAGs & Swarm Coordination Contracts
 * Reference: hermes-agent-main/hermes_cli/goals.py, hermes_cli/loops.py
 * Subsystem: Target #74 / ADR-117
 */
export const DEFAULT_GOAL_MAX_TURNS = 20;
export const DEFAULT_GOAL_JUDGE_TIMEOUT_MS = 30_000;
export const DEFAULT_GATE_TIMEOUT_SECONDS = 300;
export const DEFAULT_GATE_MAX_RETRIES = 3;
export const GATE_OUTPUT_TAIL_CHARS = 3000;
export const DEFAULT_MAX_CONSECUTIVE_PARSE_FAILURES = 3;
export const DEFAULT_MAX_CONSECUTIVE_TRANSPORT_FAILURES = 5;
