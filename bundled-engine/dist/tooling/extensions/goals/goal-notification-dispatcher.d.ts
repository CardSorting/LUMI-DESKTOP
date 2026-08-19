/**
 * goal-notification-dispatcher.ts
 *
 * Cross-Platform Desktop & Terminal Notification Dispatcher for Persistent Goals & Quality Gates (ADR-117).
 *
 * Supports:
 * - macOS: native osascript notification alerts with audio cues ('Ping', 'Glass', 'Basso')
 * - Linux: native notify-send alerts with urgency flags (-u low/normal/critical)
 * - Windows: PowerShell Toast notifications
 * - Terminal: OSC 99 / OSC 777 escape sequences & Bell alert (\x07)
 * - Web: Web Notification API bridge
 *
 * Includes DND mode, urgency thresholds, per-session rate limiting, and in-memory history buffer.
 */
import type { GoalNotificationEvent, GoalNotificationPreferences, GoalNotificationRecord } from "../../../core/contracts/goal.contracts.js";
export declare const DEFAULT_GOAL_NOTIFICATION_PREFERENCES: GoalNotificationPreferences;
export type GoalNotificationListener = (record: GoalNotificationRecord) => void;
export declare class GoalDesktopNotificationDispatcher {
    private preferences;
    private readonly history;
    private readonly listeners;
    private readonly lastNotifiedPerSession;
    private static readonly MAX_HISTORY;
    private static readonly SESSION_COOLDOWN_MS;
    constructor(initialPreferences?: Partial<GoalNotificationPreferences>);
    /**
     * Updates notification preferences.
     */
    updatePreferences(updates: Partial<GoalNotificationPreferences>): GoalNotificationPreferences;
    /**
     * Retrieves active notification preferences.
     */
    getPreferences(): GoalNotificationPreferences;
    /**
     * Subscribes a listener to receive notification records.
     */
    subscribe(listener: GoalNotificationListener): () => void;
    /**
     * Dispatches a desktop notification across platform-specific notification APIs.
     */
    dispatch(event: GoalNotificationEvent): Promise<{
        dispatched: boolean;
        channels: string[];
        record?: GoalNotificationRecord;
        reason?: string;
    }>;
    /**
     * Retrieves notification history.
     */
    getHistory(filter?: {
        unreadOnly?: boolean;
        limit?: number;
    }): readonly GoalNotificationRecord[];
    /**
     * Marks a notification record as read.
     */
    markAsRead(id: string): boolean;
    /**
     * Clears notification history.
     */
    clearHistory(): void;
    private dispatchMacOS;
    private dispatchLinux;
    private dispatchWindows;
    private dispatchTerminalEscape;
    private meetsUrgencyThreshold;
    private escapeForOsascript;
    private escapeShell;
}
