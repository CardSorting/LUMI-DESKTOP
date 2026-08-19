import type { EngineProgressEvent } from "../../core/contracts/agent.contracts.js";
import type { Component } from "../tui.js";
export interface AgentActivityTimelineOptions {
    model: string;
    maxVisibleActivities?: number;
    startedAt?: number;
}
/** A compact, persistent activity audit trail for one agent turn. */
export declare class AgentActivityTimeline implements Component {
    private readonly model;
    private readonly maxVisibleActivities;
    private readonly startedAt;
    private readonly entries;
    private readonly order;
    private readonly text;
    private elapsedMs;
    private terminalStatus;
    private highestSequence;
    constructor(options: AgentActivityTimelineOptions);
    update(event: EngineProgressEvent): void;
    setElapsed(elapsedMs: number): void;
    completeIfNeeded(elapsedMs: number): void;
    failIfNeeded(message: string, elapsedMs: number): void;
    cancelIfNeeded(message: string, elapsedMs: number): void;
    settleIfNeeded(outcome: "completed" | "failed" | "cancelled", message: string, elapsedMs: number): void;
    isTerminal(): boolean;
    getTerminalStatus(): "completed" | "failed" | "cancelled" | null;
    invalidate(): void;
    render(width: number): string[];
    private buildText;
    private renderStagePipeline;
    private entriesHavePhase;
    getFollowUpSuggestions(): string[];
    private renderCompletionHighlights;
    private renderFollowUpSuggestions;
    private phaseBadge;
    private formatRow;
    private settleActiveEntries;
    private statusStyle;
    private formatElapsed;
}
