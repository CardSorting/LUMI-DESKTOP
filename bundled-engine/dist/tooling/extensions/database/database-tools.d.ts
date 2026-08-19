/**
 * [LAYER: TOOLING EXTENSION]
 * database-tools.ts
 *
 * Model tool suite exposing Apex-Tier Hybrid In-Memory + Handrolled BroccoliDB Kernel operations
 * (Phase 71 / ADR-120, Phase 72 / ADR-121 & Phase 73 / ADR-122).
 *
 * Exposes db_inspect_status, db_query_table, db_explain_query, db_natural_query,
 * db_table_schema, db_table_stats, db_aggregate, db_table_branch, db_undo_redo,
 * db_render_view, db_relational_join, db_checkpoint_wal, db_cas_audit,
 * db_timeline_history, and db_rollback_timeline to the model tool registry.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { BroccoliDatabaseKernel } from "../../../sessions/extensions/substrate/broccolidb-kernel.js";
export declare class DatabaseToolSuite {
    private readonly kernel;
    constructor(kernel: BroccoliDatabaseKernel);
    getTools(): ToolDefinition[];
}
