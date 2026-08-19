/**
 * cron-notification-dispatcher.ts
 *
 * Cross-Platform Desktop & Terminal Notification Dispatcher for Scheduled Workflows & Background Automations (ADR-016).
 *
 * Supports:
 * - macOS: native osascript notification alerts with audio cues ('Ping', 'Glass', 'Basso')
 * - Linux: native notify-send alerts with urgency flags (-u low/normal/critical)
 * - Windows: PowerShell Toast notifications
 * - Terminal: OSC 99 / OSC 777 escape sequences & Bell alert (\x07)
 * - Web: Web Notification API bridge
 *
 * Includes DND mode, urgency thresholds, per-job rate limiting, and in-memory history buffer.
 */
import type { CronNotificationEvent, CronNotificationPreferences, CronNotificationRecord } from "../../../core/contracts/cron.contracts.js";
export declare const DEFAULT_CRON_NOTIFICATION_PREFERENCES: CronNotificationPreferences;
export type CronNotificationListener = (record: CronNotificationRecord) => void;
export declare class CronDesktopNotificationDispatcher {
    private preferences;
    private readonly history;
    private readonly listeners;
    private readonly lastNotifiedPerJob;
    private static readonly MAX_HISTORY;
    private static readonly JOB_COOLDOWN_MS;
    constructor(initialPreferences?: Partial<CronNotificationPreferences>);
    /**
     * Updates notification preferences.
     */
    updatePreferences(updates: Partial<CronNotificationPreferences>): CronNotificationPreferences;
    /**
     * Retrieves active notification preferences.
     */
    getPreferences(): CronNotificationPreferences;
    /**
     * Subscribes a listener to receive notification records.
     */
    subscribe(listener: CronNotificationListener): () => void;
    /**
     * Dispatches a desktop notification across platform-specific notification APIs.
     */
    dispatch(event: CronNotificationEvent): Promise<{
        dispatched: boolean;
        channels: string[];
        record: CronNotificationRecord;
    }>;
    /**
     * Retrieves notification history.
     */
    getHistory(limit?: number, unreadOnly?: boolean): readonly CronNotificationRecord[];
    /**
     * Marks a notification record or all notifications as read.
     */
    markAsRead(recordId?: string): number;
    /**
     * Clears notification history.
     */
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
