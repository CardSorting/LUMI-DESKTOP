/**
 * [LAYER: SESSIONS EXTENSION]
 * broccolidb-natural-query.ts
 *
 * Deterministic Natural Language Query Parser for BroccoliDB (Phase 72 / ADR-121).
 *
 * Converts conversational, human-friendly natural search expressions into structured
 * DbQueryOptions without any external LLM roundtrips, ensuring instantaneous (<0.1 ms)
 * offline search translation for non-technical users and agentic tooling.
 */
import type { NaturalQueryParsed } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliNaturalQueryParser {
    /**
     * Parses a natural language query string into structured DbQueryOptions and table metadata.
     */
    static parse(rawText: string, defaultTable?: string): NaturalQueryParsed;
}
