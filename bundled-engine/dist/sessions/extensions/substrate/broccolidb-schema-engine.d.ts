/**
 * [LAYER: SESSIONS EXTENSION]
 * broccolidb-schema-engine.ts
 *
 * Declarative Schema Evolution, Type Coercion & Migration Engine (Phase 73 / ADR-122).
 *
 * Implements versioned table schemas, on-read/batch migrations, automatic type coercion
 * (string to number, ISO date to timestamp), and human-friendly schema validation.
 */
import type { SchemaValidationResult, TableSchemaVersionDefinition } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliSchemaEngine<T extends Record<string, unknown> = Record<string, unknown>> {
    private schema?;
    setSchema(schema: TableSchemaVersionDefinition<T>): void;
    getSchema(): TableSchemaVersionDefinition<T> | undefined;
    getSchemaVersion(): number;
    /**
     * Validates and coerces a record against active schema rules.
     */
    validateAndCoerce(record: T): SchemaValidationResult;
    /**
     * Migrates a historical record from an older schema version up to current version.
     */
    migrateRecord(record: Record<string, unknown>, fromVersion: number): T;
}
