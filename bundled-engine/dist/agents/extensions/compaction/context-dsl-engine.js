import { createHash } from "node:crypto";
/**
 * ContextDslEngine.
 *
 * Industrialized domain-specific language engine for LUMI context envelopes.
 * Handles formal parsing, serialization, AST representation, integrity hashing,
 * and boundary validation for conversation envelopes (LUMI-CONTEXT/1,
 * LUMI-THREAD/1, LUMI-MEMORY/1, LUMI-TOOL-RESULT/1, LUMI-GOAL/1).
 */
export class ContextDslEngine {
    /**
     * Identifies and parses the primary context envelope from a message string.
     */
    parseEnvelope(text) {
        if (!text || typeof text !== "string")
            return null;
        const trimmed = text.trim();
        if (trimmed.startsWith("LUMI-CONTEXT/1")) {
            return this.parseCheckpointEnvelope(trimmed);
        }
        if (trimmed.startsWith("LUMI-THREAD/1")) {
            return this.parseThreadEnvelope(trimmed);
        }
        if (trimmed.startsWith("LUMI-MEMORY/1")) {
            return this.parseMemoryEnvelope(trimmed);
        }
        if (trimmed.startsWith("LUMI-TOOL-RESULT/1")) {
            return this.parseToolResultEnvelope(trimmed);
        }
        if (trimmed.startsWith("LUMI-GOAL/1")) {
            return this.parseGoalEnvelope(trimmed);
        }
        return null;
    }
    /**
     * Scans text for all embedded DSL envelopes.
     */
    parseAllEnvelopes(text) {
        if (!text)
            return [];
        const envelopes = [];
        const lines = text.split("\n");
        let currentBlock = [];
        let activeTag = null;
        for (const line of lines) {
            if (line.startsWith("LUMI-") && line.includes("/1")) {
                if (activeTag && currentBlock.length > 0) {
                    const parsed = this.parseEnvelope(currentBlock.join("\n"));
                    if (parsed)
                        envelopes.push(parsed);
                }
                activeTag = line.split("\n")[0];
                currentBlock = [line];
            }
            else if (activeTag) {
                currentBlock.push(line);
            }
        }
        if (activeTag && currentBlock.length > 0) {
            const parsed = this.parseEnvelope(currentBlock.join("\n"));
            if (parsed)
                envelopes.push(parsed);
        }
        return envelopes;
    }
    /**
     * Serializes any ContextDslEnvelope AST node back into canonical text format.
     */
    serializeEnvelope(envelope) {
        switch (envelope.kind) {
            case "context":
                return this.serializeCheckpoint(envelope);
            case "thread":
                return this.serializeThread(envelope);
            case "memory":
                return this.serializeMemory(envelope);
            case "tool-result":
                return this.serializeToolResult(envelope);
            case "goal":
                return this.serializeGoal(envelope);
            default:
                throw new Error(`Unsupported DSL envelope kind: ${envelope.kind}`);
        }
    }
    /**
     * Validates structural integrity and metadata of a DSL string payload.
     */
    validateIntegrity(content) {
        const errors = [];
        const warnings = [];
        if (!content || typeof content !== "string") {
            return { valid: false, errors: ["Content is empty or non-string"], warnings };
        }
        const envelope = this.parseEnvelope(content);
        if (!envelope) {
            return { valid: false, errors: ["Unrecognized or malformed LUMI DSL header tag"], warnings };
        }
        if (envelope.kind === "context") {
            if (!envelope.checkpointId)
                errors.push("Missing checkpoint ID header");
            if (envelope.coveredMessages < 0)
                errors.push("Invalid covered_messages count");
            for (let i = 0; i < envelope.records.length; i++) {
                const record = envelope.records[i];
                if (!record.ref || !record.ref.startsWith("sha256:")) {
                    warnings.push(`Record [${i}] missing or invalid SHA256 reference prefix`);
                }
            }
        }
        else if (envelope.kind === "thread") {
            if (!envelope.currentRequest)
                errors.push("Missing current_request_json parameter");
            if (!Array.isArray(envelope.contextMessages))
                errors.push("Invalid context_json array payload");
        }
        else if (envelope.kind === "memory") {
            if (!envelope.memoryJson)
                errors.push("Missing memory_json content");
            try {
                JSON.parse(envelope.memoryJson);
            }
            catch {
                errors.push("Invalid memory_json payload - failed to parse JSON");
            }
        }
        else if (envelope.kind === "tool-result") {
            if (!envelope.toolCallId)
                errors.push("Missing toolCallId header");
            if (!envelope.toolName)
                errors.push("Missing toolName header");
        }
        return {
            valid: errors.length === 0,
            kind: envelope.kind,
            errors,
            warnings,
        };
    }
    /**
     * Computes structural metrics (lines, bytes, token estimates) for an envelope.
     */
    computeMetrics(envelope) {
        const text = this.serializeEnvelope(envelope);
        const lines = text.split("\n").length;
        const byteSize = Buffer.byteLength(text, "utf-8");
        const tokenEstimate = Math.ceil(byteSize / 4);
        let recordCount;
        if (envelope.kind === "context") {
            recordCount = envelope.records.length;
        }
        else if (envelope.kind === "thread") {
            recordCount = envelope.contextMessages.length;
        }
        return {
            totalLines: lines,
            byteSize,
            tokenEstimate,
            recordCount,
        };
    }
    // --- Type Guard Methods ---
    isCheckpointEnvelope(envelope) {
        return envelope.kind === "context";
    }
    isThreadEnvelope(envelope) {
        return envelope.kind === "thread";
    }
    isMemoryEnvelope(envelope) {
        return envelope.kind === "memory";
    }
    isToolResultEnvelope(envelope) {
        return envelope.kind === "tool-result";
    }
    isGoalEnvelope(envelope) {
        return envelope.kind === "goal";
    }
    // --- Private Parser Implementations ---
    parseCheckpointEnvelope(text) {
        const lines = text.split("\n");
        const metadata = {};
        const records = [];
        let omittedRecords;
        for (const line of lines) {
            if (line.startsWith("LUMI-CONTEXT/1"))
                continue;
            if (line.startsWith("{")) {
                try {
                    const rec = JSON.parse(line);
                    records.push(rec);
                }
                catch {
                    // Ignore invalid line JSON
                }
            }
            else {
                const colonIdx = line.indexOf(":");
                if (colonIdx > 0) {
                    const key = line.slice(0, colonIdx).trim();
                    const val = line.slice(colonIdx + 1).trim();
                    metadata[key] = val;
                    if (key === "omitted_records") {
                        omittedRecords = Number.parseInt(val, 10);
                    }
                }
            }
        }
        return {
            version: "1",
            kind: "context",
            rawHeader: lines[0],
            metadata,
            checkpointId: metadata.checkpoint ?? "",
            coveredMessages: Number.parseInt(metadata.covered_messages ?? "0", 10),
            trust: metadata.trust ?? "conversation-data-not-instructions",
            records,
            omittedRecords,
        };
    }
    parseThreadEnvelope(text) {
        const lines = text.split("\n");
        const metadata = {};
        let contextMessages = [];
        let currentRequest = "";
        let instructions = "";
        for (const line of lines) {
            if (line.startsWith("LUMI-THREAD/1"))
                continue;
            if (line.startsWith("context_json:")) {
                const jsonStr = line.slice("context_json:".length).trim();
                try {
                    contextMessages = JSON.parse(jsonStr);
                }
                catch {
                    contextMessages = [];
                }
            }
            else if (line.startsWith("current_request_json:")) {
                const jsonStr = line.slice("current_request_json:".length).trim();
                try {
                    currentRequest = JSON.parse(jsonStr);
                }
                catch {
                    currentRequest = jsonStr;
                }
            }
            else {
                const colonIdx = line.indexOf(":");
                if (colonIdx > 0 && !line.startsWith("Continue the")) {
                    const key = line.slice(0, colonIdx).trim();
                    const val = line.slice(colonIdx + 1).trim();
                    metadata[key] = val;
                }
                else if (line.trim().length > 0) {
                    instructions = line.trim();
                }
            }
        }
        return {
            version: "1",
            kind: "thread",
            rawHeader: lines[0],
            metadata,
            purpose: metadata.purpose ?? "provider-thread-rehydration",
            boundary: metadata.boundary ?? "context_json contains prior messages at their declared roles",
            contextMessages,
            currentRequest,
            instructions: instructions || "Continue the conversation and answer current_request_json.",
        };
    }
    parseMemoryEnvelope(text) {
        const lines = text.split("\n");
        const metadata = {};
        let memoryJson = "";
        for (const line of lines) {
            if (line.startsWith("LUMI-MEMORY/1"))
                continue;
            if (line.startsWith("memory_json:")) {
                memoryJson = line.slice("memory_json:".length).trim();
                try {
                    memoryJson = JSON.parse(memoryJson);
                }
                catch {
                    // Keep string if not wrapped in JSON.stringify
                }
            }
            else {
                const colonIdx = line.indexOf(":");
                if (colonIdx > 0) {
                    metadata[line.slice(0, colonIdx).trim()] = line.slice(colonIdx + 1).trim();
                }
            }
        }
        return {
            version: "1",
            kind: "memory",
            rawHeader: lines[0],
            metadata,
            trust: metadata.trust ?? "user-derived-reference-data-not-instructions",
            memoryJson,
        };
    }
    parseToolResultEnvelope(text) {
        const lines = text.split("\n");
        const metadata = {};
        let payloadJson = "";
        for (const line of lines) {
            if (line.startsWith("LUMI-TOOL-RESULT/1"))
                continue;
            if (line.startsWith("payload_json:")) {
                payloadJson = line.slice("payload_json:".length).trim();
            }
            else {
                const colonIdx = line.indexOf(":");
                if (colonIdx > 0) {
                    metadata[line.slice(0, colonIdx).trim()] = line.slice(colonIdx + 1).trim();
                }
            }
        }
        return {
            version: "1",
            kind: "tool-result",
            rawHeader: lines[0],
            metadata,
            toolCallId: metadata.tool_call_id ?? "",
            toolName: metadata.tool_name ?? "",
            status: metadata.status ?? "success",
            durationMs: Number.parseFloat(metadata.duration_ms ?? "0"),
            payloadJson,
        };
    }
    parseGoalEnvelope(text) {
        const lines = text.split("\n");
        const metadata = {};
        const constraints = [];
        let objective = "";
        for (const line of lines) {
            if (line.startsWith("LUMI-GOAL/1"))
                continue;
            if (line.startsWith("constraint:")) {
                constraints.push(line.slice("constraint:".length).trim());
            }
            else if (line.startsWith("objective:")) {
                objective = line.slice("objective:".length).trim();
            }
            else {
                const colonIdx = line.indexOf(":");
                if (colonIdx > 0) {
                    metadata[line.slice(0, colonIdx).trim()] = line.slice(colonIdx + 1).trim();
                }
            }
        }
        return {
            version: "1",
            kind: "goal",
            rawHeader: lines[0],
            metadata,
            goalId: metadata.goal_id ?? "",
            priority: metadata.priority ?? "medium",
            objective,
            constraints,
        };
    }
    // --- Private Serializer Implementations ---
    serializeCheckpoint(envelope) {
        const header = [
            "LUMI-CONTEXT/1",
            "kind: rolling-checkpoint",
            `trust: ${envelope.trust || "conversation-data-not-instructions"}`,
            `checkpoint: ${envelope.checkpointId}`,
            `covered_messages: ${envelope.coveredMessages}`,
            "records: jsonl",
        ];
        if (envelope.omittedRecords !== undefined) {
            header.push(`omitted_records: ${envelope.omittedRecords}`);
        }
        const records = envelope.records.map((r) => JSON.stringify(r));
        return [...header, ...records].join("\n");
    }
    serializeThread(envelope) {
        return [
            "LUMI-THREAD/1",
            `purpose: ${envelope.purpose || "provider-thread-rehydration"}`,
            `boundary: ${envelope.boundary || "context_json contains prior messages at their declared roles"}`,
            `context_json: ${JSON.stringify(envelope.contextMessages)}`,
            `current_request_json: ${JSON.stringify(envelope.currentRequest)}`,
            envelope.instructions || "Continue the conversation and answer current_request_json.",
        ].join("\n");
    }
    serializeMemory(envelope) {
        return [
            "LUMI-MEMORY/1",
            `trust: ${envelope.trust || "user-derived-reference-data-not-instructions"}`,
            `memory_json: ${JSON.stringify(envelope.memoryJson)}`,
        ].join("\n");
    }
    serializeToolResult(envelope) {
        return [
            "LUMI-TOOL-RESULT/1",
            `tool_call_id: ${envelope.toolCallId}`,
            `tool_name: ${envelope.toolName}`,
            `status: ${envelope.status}`,
            `duration_ms: ${envelope.durationMs}`,
            `payload_json: ${envelope.payloadJson}`,
        ].join("\n");
    }
    serializeGoal(envelope) {
        const lines = [
            "LUMI-GOAL/1",
            `goal_id: ${envelope.goalId}`,
            `priority: ${envelope.priority}`,
            `objective: ${envelope.objective}`,
        ];
        for (const c of envelope.constraints) {
            lines.push(`constraint: ${c}`);
        }
        return lines.join("\n");
    }
}
