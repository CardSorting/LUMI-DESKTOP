/**
 * streaming-scrubber-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing streaming delta scrub events,
 * reasoning tag suppression metrics, and multi-session holdback states (Phase 137 / ADR-113 / Target #77).
 */
import { BroccoliStreamingScrubberSubstrate } from "../../sessions/extensions/streaming_scrubber/broccoli-streaming-scrubber-substrate.js";
import { DeterministicStreamingScrubberEngine } from "../../agents/extensions/streaming_scrubber/deterministic-streaming-scrubber-engine.js";
export type StreamingScrubberDashboardViewMode = "overview" | "sessions" | "events" | "health" | "raw";
export declare class StreamingScrubberDashboardModal {
    private readonly substrate;
    private readonly engine;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliStreamingScrubberSubstrate, engine?: DeterministicStreamingScrubberEngine);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: StreamingScrubberDashboardViewMode): void;
    cycleViewMode(): StreamingScrubberDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: StreamingScrubberDashboardViewMode;
    };
    render(): string;
}
