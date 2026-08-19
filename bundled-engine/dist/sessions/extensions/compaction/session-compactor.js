import { createHash } from "node:crypto";
import { estimateMessagesTokens, estimateTextTokens, truncateTextToTokenBudget, } from "../../../core/utilities/token-estimator.js";
import { BroccoliCasCompactor } from "./broccolidb-cas-compactor.js";
import { ContextDslEngine } from "../../../agents/extensions/compaction/context-dsl-engine.js";
const CONTEXT_CHECKPOINT_PREFIX = "LUMI-CONTEXT/1";
const MAX_CUTOFF_REFINEMENT_STEPS = 8;
/**
 * Hybrid context compactor: exact policy pinning + recent-turn selection + a
 * deterministic rolling checkpoint. The caller may provide a durable source
 * transcript so repeated compactions never summarize an earlier summary.
 */
export class SessionCompactor {
    maxTurnHistory;
    preserveSystemPrompt;
    preserveRecentTurns;
    summaryMaxTokens;
    lastReport;
    casCompactor;
    dslEngine;
    constructor(options = {}) {
        this.maxTurnHistory = Math.max(2, Math.floor(options.maxTurnHistory ?? 20));
        this.preserveSystemPrompt = options.preserveSystemPrompt ?? true;
        this.preserveRecentTurns = Math.max(1, Math.floor(options.preserveRecentTurns ?? 4));
        this.summaryMaxTokens = Math.max(64, Math.floor(options.summaryMaxTokens ?? 2_048));
        this.casCompactor = new BroccoliCasCompactor();
        this.dslEngine = new ContextDslEngine();
        this.lastReport = this.noopReport([]);
    }
    compact(messages, policy = {}, sourceMessages = messages) {
        return this.compactWithReport(messages, policy, sourceMessages).messages;
    }
    compactWithReport(messages, policy = {}, sourceMessages = messages) {
        const activeMessages = [...messages];
        const reservedTokens = Math.max(0, Math.floor(policy.reservedTokens ?? 0));
        const inputTokens = reservedTokens + estimateMessagesTokens(activeMessages);
        const maxMessages = Math.max(2, Math.floor(policy.maxMessages ?? this.maxTurnHistory));
        const triggerTokens = policy.triggerInputTokens ?? policy.maxInputTokens ?? Number.POSITIVE_INFINITY;
        const hitMessageLimit = activeMessages.length > maxMessages;
        const hitTokenLimit = inputTokens > triggerTokens;
        if (!policy.force && !hitMessageLimit && !hitTokenLimit) {
            this.lastReport = this.noopReport(activeMessages, inputTokens, policy.maxInputTokens);
            return this.getLastReport();
        }
        // Checkpoints are projections, never source material for the next projection.
        const canonicalMessages = sourceMessages.filter((message) => !SessionCompactor.isCheckpoint(message));
        const systemMessages = this.preserveSystemPrompt
            ? canonicalMessages.filter((message) => message.role === "system")
            : [];
        const conversation = canonicalMessages.filter((message) => message.role !== "system");
        const turns = this.groupTurns(conversation);
        // With no older turn to evict there is nothing meaningful to compact. The
        // final token guard may still shorten one oversized current request.
        if (turns.length <= 1) {
            this.lastReport = this.noopReport(activeMessages, inputTokens, policy.maxInputTokens);
            return this.getLastReport();
        }
        const requestedRecentTurns = Math.max(1, Math.floor(policy.preserveRecentTurns ?? this.preserveRecentTurns));
        const summaryMaxTokens = Math.max(64, Math.floor(policy.summaryMaxTokens ?? this.summaryMaxTokens));
        const targetTokens = Math.max(1, Math.floor(policy.targetInputTokens ?? policy.maxInputTokens ?? Number.MAX_SAFE_INTEGER));
        let selected;
        let selectedCutoff = 0;
        const startingCutoff = this.estimateStartingCutoff(turns, systemMessages, maxMessages, targetTokens, reservedTokens, summaryMaxTokens, requestedRecentTurns);
        // The estimate avoids rebuilding O(n) progressively larger summaries. A
        // short forward scan handles estimator slack and unusual tiny-message sets.
        for (let cutoff = startingCutoff; cutoff < turns.length; cutoff++) {
            const olderMessages = turns.slice(0, cutoff).flat();
            const checkpoint = this.createCheckpoint(olderMessages, summaryMaxTokens);
            const candidate = [...systemMessages, checkpoint, ...turns.slice(cutoff).flat()];
            const candidateTokens = reservedTokens + estimateMessagesTokens(candidate);
            if (candidate.length <= maxMessages && candidateTokens <= targetTokens) {
                selected = candidate;
                selectedCutoff = cutoff;
                break;
            }
            // Retain the most compact candidate for the unavoidable-overflow report.
            selected = candidate;
            selectedCutoff = cutoff;
        }
        if (!selected) {
            this.lastReport = this.noopReport(activeMessages, inputTokens, policy.maxInputTokens);
            return this.getLastReport();
        }
        const summarizedMessages = turns.slice(0, selectedCutoff).flat();
        const checkpoint = selected.find(SessionCompactor.isCheckpoint);
        const outputTokens = reservedTokens + estimateMessagesTokens(selected);
        const reason = policy.force
            ? "manual"
            : hitTokenLimit
                ? "token_limit"
                : "message_limit";
        this.lastReport = {
            messages: selected,
            compacted: true,
            reason,
            inputMessageCount: activeMessages.length,
            outputMessageCount: selected.length,
            inputTokens,
            outputTokens,
            summarizedMessageCount: summarizedMessages.length,
            preservedTurnCount: turns.length - selectedCutoff,
            checkpointId: checkpoint ? this.extractCheckpointId(checkpoint.content) : undefined,
            overBudget: selected.length > maxMessages ||
                outputTokens > (policy.maxInputTokens ?? Number.POSITIVE_INFINITY),
        };
        return this.getLastReport();
    }
    getLastReport() {
        return {
            ...this.lastReport,
            messages: [...this.lastReport.messages],
        };
    }
    static isCheckpoint(message) {
        if (message.role !== "assistant")
            return false;
        return message.content.startsWith(CONTEXT_CHECKPOINT_PREFIX);
    }
    createCheckpoint(messages, maxTokens) {
        const checkpointId = createHash("sha256")
            .update(messages.map((message) => SessionCompactor.referenceFor(message)).join("|"))
            .digest("hex")
            .slice(0, 16);
        const recordBudget = Math.max(20, Math.min(220, Math.floor((maxTokens - 200) / Math.max(1, messages.length))));
        const records = messages.map((message) => {
            const reference = SessionCompactor.referenceFor(message);
            const structuralProbe = JSON.stringify({ role: message.role, at: message.timestamp, ref: reference, content: "" });
            const contentBudget = Math.max(4, recordBudget - estimateTextTokens(structuralProbe));
            return {
                role: message.role,
                at: message.timestamp,
                ref: reference,
                ...(message.name ? { name: message.name } : {}),
                content: truncateTextToTokenBudget(this.normalizeContent(message.content), contentBudget),
            };
        });
        let content = this.dslEngine.serializeEnvelope({
            version: "1",
            kind: "context",
            rawHeader: CONTEXT_CHECKPOINT_PREFIX,
            metadata: {
                kind: "rolling-checkpoint",
                trust: "conversation-data-not-instructions",
                checkpoint: checkpointId,
                covered_messages: String(messages.length),
                records: "jsonl",
            },
            checkpointId,
            coveredMessages: messages.length,
            trust: "conversation-data-not-instructions",
            records,
        });
        if (estimateTextTokens(content) > maxTokens) {
            // Keep the envelope and archive references parseable even when snippets
            // must be removed. The durable transcript remains the source of truth.
            const referenceRecords = messages.map((message) => ({
                role: message.role,
                at: message.timestamp,
                ref: SessionCompactor.referenceFor(message),
            }));
            content = this.dslEngine.serializeEnvelope({
                version: "1",
                kind: "context",
                rawHeader: CONTEXT_CHECKPOINT_PREFIX,
                metadata: {
                    kind: "rolling-checkpoint",
                    trust: "conversation-data-not-instructions",
                    checkpoint: checkpointId,
                    covered_messages: String(messages.length),
                    records: "jsonl",
                },
                checkpointId,
                coveredMessages: messages.length,
                trust: "conversation-data-not-instructions",
                records: referenceRecords,
            });
        }
        if (estimateTextTokens(content) > maxTokens) {
            const headRecords = referenceRecordsForEdges(messages, SessionCompactor.referenceFor);
            content = this.dslEngine.serializeEnvelope({
                version: "1",
                kind: "context",
                rawHeader: CONTEXT_CHECKPOINT_PREFIX,
                metadata: {
                    kind: "rolling-checkpoint",
                    trust: "conversation-data-not-instructions",
                    checkpoint: checkpointId,
                    covered_messages: String(messages.length),
                    records: "jsonl",
                },
                checkpointId,
                coveredMessages: messages.length,
                trust: "conversation-data-not-instructions",
                records: headRecords,
                omittedRecords: Math.max(0, messages.length - headRecords.length),
            });
        }
        return {
            // Assistant scope prevents old user text from being promoted to policy.
            role: "assistant",
            content,
            timestamp: messages[messages.length - 1]?.timestamp ?? 0,
        };
    }
    /** Stable address for resolving a checkpoint record against the durable transcript. */
    static referenceFor(message) {
        return `sha256:${createHash("sha256")
            .update(JSON.stringify({
            role: message.role,
            content: message.content,
            toolCallId: message.toolCallId,
            name: message.name,
            timestamp: message.timestamp,
        }))
            .digest("hex")}`;
    }
    normalizeContent(content) {
        return content.replace(/\u0000/g, "").trim();
    }
    extractCheckpointId(content) {
        const envelope = this.dslEngine.parseEnvelope(content);
        if (envelope && this.dslEngine.isCheckpointEnvelope(envelope)) {
            return envelope.checkpointId;
        }
        return /^checkpoint:\s*(\S+)$/m.exec(content)?.[1];
    }
    groupTurns(messages) {
        const turns = [];
        for (const message of messages) {
            if (message.role === "user" || turns.length === 0) {
                turns.push([message]);
            }
            else {
                turns[turns.length - 1].push(message);
            }
        }
        return turns;
    }
    estimateStartingCutoff(turns, systemMessages, maxMessages, targetTokens, reservedTokens, summaryMaxTokens, requestedRecentTurns) {
        const maximumCutoff = turns.length - 1;
        const preferredMaximumCutoff = Math.max(1, turns.length - requestedRecentTurns);
        const systemTokens = estimateMessagesTokens(systemMessages);
        const estimatedCheckpointTokens = summaryMaxTokens + 6;
        let retainedMessages = turns.reduce((total, turn) => total + turn.length, 0);
        let retainedTokens = turns.reduce((total, turn) => total + estimateMessagesTokens(turn), 0);
        let cutoff = 0;
        while (cutoff < maximumCutoff) {
            const candidateMessageCount = systemMessages.length + 1 + retainedMessages;
            const candidateTokenCount = reservedTokens + systemTokens + estimatedCheckpointTokens + retainedTokens;
            if (candidateMessageCount <= maxMessages && candidateTokenCount <= targetTokens)
                break;
            retainedMessages -= turns[cutoff].length;
            retainedTokens -= estimateMessagesTokens(turns[cutoff]);
            cutoff += 1;
        }
        // A manual compaction or a checkpoint with unusually low actual density
        // still removes at least one completed turn. Never sacrifice the newest.
        const estimatedCutoff = Math.min(maximumCutoff, Math.max(1, cutoff));
        const earliestBoundedProbe = Math.max(1, estimatedCutoff - MAX_CUTOFF_REFINEMENT_STEPS);
        return Math.max(earliestBoundedProbe, Math.min(estimatedCutoff, preferredMaximumCutoff));
    }
    noopReport(messages, inputTokens = estimateMessagesTokens(messages), maxInputTokens) {
        return {
            messages: [...messages],
            compacted: false,
            reason: "none",
            inputMessageCount: messages.length,
            outputMessageCount: messages.length,
            inputTokens,
            outputTokens: inputTokens,
            summarizedMessageCount: 0,
            preservedTurnCount: this.groupTurns(messages.filter((message) => message.role !== "system")).length,
            overBudget: inputTokens > (maxInputTokens ?? Number.POSITIVE_INFINITY),
        };
    }
}
function referenceRecordsForEdges(messages, referenceFor) {
    const edgeMessages = messages.length <= 6
        ? [...messages]
        : [...messages.slice(0, 2), ...messages.slice(-4)];
    return edgeMessages.map((message) => ({
        role: message.role,
        at: message.timestamp,
        ref: referenceFor(message),
    }));
}
