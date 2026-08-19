/**
 * kanban.contracts.ts
 *
 * Core data contracts for the Deterministic Kanban Board Dispatcher, Task DAG & Multi-Agent Issue Orchestrator
 * Upgraded to World-Class Industry Standards (Linear, Jira, GitHub Projects, and Hermes parity) - ADR-118.
 */
export const BLOCK_RECURRENCE_LIMIT = 2;
export const DEFAULT_KANBAN_COLUMNS = [
    "triage",
    "backlog",
    "todo",
    "ready",
    "in_progress",
    "blocked",
    "review",
    "done",
    "archived",
];
