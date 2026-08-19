/**
 * [LAYER: SESSIONS EXTENSION]
 * broccolidb-schema-engine.ts
 *
 * Declarative Schema Evolution, Type Coercion & Migration Engine (Phase 73 / ADR-122).
 *
 * Implements versioned table schemas, on-read/batch migrations, automatic type coercion
 * (string to number, ISO date to timestamp), and human-friendly schema validation.
 */
export class BroccoliSchemaEngine {
    schema;
    setSchema(schema) {
        this.schema = schema;
    }
    getSchema() {
        return this.schema;
    }
    getSchemaVersion() {
        return this.schema?.version ?? 1;
    }
    /**
     * Validates and coerces a record against active schema rules.
     */
    validateAndCoerce(record) {
        if (!this.schema) {
            return { valid: true, errors: [], coercedRecord: { ...record } };
        }
        const errors = [];
        const coerced = { ...record };
        for (const [fieldName, fieldDef] of Object.entries(this.schema.fields)) {
            let val = coerced[fieldName];
            // Required check
            if (val === undefined || val === null) {
                if (fieldDef.default !== undefined) {
                    coerced[fieldName] = fieldDef.default;
                    val = fieldDef.default;
                }
                else if (fieldDef.required) {
                    errors.push(`Field '${fieldName}' is required but was not provided.`);
                    continue;
                }
                else {
                    continue;
                }
            }
            // Type Coercion & Verification
            switch (fieldDef.type) {
                case "number": {
                    if (typeof val !== "number") {
                        const num = Number(val);
                        if (!Number.isNaN(num)) {
                            coerced[fieldName] = num;
                        }
                        else {
                            errors.push(`Field '${fieldName}' must be a number; received ${typeof val} (${JSON.stringify(val)}).`);
                        }
                    }
                    break;
                }
                case "string": {
                    if (typeof val !== "string") {
                        coerced[fieldName] = String(val);
                    }
                    break;
                }
                case "boolean": {
                    if (typeof val !== "boolean") {
                        if (val === "true" || val === 1)
                            coerced[fieldName] = true;
                        else if (val === "false" || val === 0)
                            coerced[fieldName] = false;
                        else
                            errors.push(`Field '${fieldName}' must be a boolean; received ${typeof val}.`);
                    }
                    break;
                }
                case "array": {
                    if (!Array.isArray(val)) {
                        errors.push(`Field '${fieldName}' must be an array; received ${typeof val}.`);
                    }
                    break;
                }
                case "object": {
                    if (typeof val !== "object" || val === null || Array.isArray(val)) {
                        errors.push(`Field '${fieldName}' must be an object; received ${typeof val}.`);
                    }
                    break;
                }
                case "date": {
                    if (typeof val === "string") {
                        const parsed = Date.parse(val);
                        if (!Number.isNaN(parsed)) {
                            coerced[fieldName] = parsed;
                        }
                    }
                    else if (val instanceof Date) {
                        coerced[fieldName] = val.getTime();
                    }
                    break;
                }
            }
        }
        return {
            valid: errors.length === 0,
            errors,
            coercedRecord: coerced,
        };
    }
    /**
     * Migrates a historical record from an older schema version up to current version.
     */
    migrateRecord(record, fromVersion) {
        if (!this.schema || !this.schema.migrations) {
            return record;
        }
        let current = { ...record };
        for (let v = fromVersion + 1; v <= this.schema.version; v++) {
            const migrationFn = this.schema.migrations[v];
            if (migrationFn) {
                current = migrationFn(current);
            }
        }
        return current;
    }
}
