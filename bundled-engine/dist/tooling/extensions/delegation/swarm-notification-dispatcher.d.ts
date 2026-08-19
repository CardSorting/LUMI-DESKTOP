/**
 * swarm-notification-dispatcher.ts
 *
 * Cross-Platform Desktop & Terminal Notification Dispatcher for Autonomous Swarm Delegation (ADR-015).
 *
 * Supports:
 * - macOS: native osascript notification alerts with audio cues ('Ping', 'Glass', 'Basso')
 * - Linux: native notify-send alerts with urgency flags (-u low/normal/critical)
 * - Windows: PowerShell Toast notifications
 * - Terminal: OSC 99 / OSC 777 escape sequences & Bell alert (\x07)
 * - Web: Web Notification API bridge
 *
 * Includes DND mode, urgency thresholds, per-task rate limiting, and in-memory history buffer.
 */
import type { SwarmNotificationEvent, SwarmNotificationPreferences, SwarmNotificationRecord } from "../../../core/contracts/delegation.contracts.js";
export declare const DEFAULT_SWARM_NOTIFICATION_PREFERENCES: SwarmNotificationPreferences;
export type SwarmNotificationListener = (record: SwarmNotificationRecord) => void;
export declare class SwarmDesktopNotificationDispatcher {
    private preferences;
    private readonly history;
    private readonly listeners;
    private readonly lastNotifiedPerTask;
    private static readonly MAX_HISTORY;
    private static readonly TASK_COOLDOWN_MS;
    constructor(initialPreferences?: Partial<SwarmNotificationPreferences>);
    updatePreferences(updates: Partial<SwarmNotificationPreferences>): SwarmNotificationPreferences;
    getPreferences(): SwarmNotificationPreferences;
    subscribe(listener: SwarmNotificationListener): () => void;
    dispatch(event: SwarmNotificationEvent): Promise<{
        dispatched: boolean;
        channels: string[];
        record: SwarmNotificationRecord;
    }>;
    getHistory(limit?: number, unreadOnly?: boolean): readonly SwarmNotificationRecord[];
    markAsRead(recordId?: string): number;
    clearHistory(): void;
    private meetsUrgencyThreshold;
    private dispatchMacOS;
    private dispatchLinux;
    private dispatchWindows;
    private dispatchTerminalOSC;
    private createRecord;
    private pushHistory;
    private notifyListeners;
}
