/**
 * kanban-notification-dispatcher.ts
 *
 * Cross-Platform Desktop & Terminal Notification Dispatcher for the Kanban Subsystem (ADR-118).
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
import type { KanbanNotificationEvent, KanbanNotificationPreferences, KanbanNotificationRecord } from "../../../core/contracts/kanban.contracts.js";
export declare const DEFAULT_NOTIFICATION_PREFERENCES: KanbanNotificationPreferences;
export type NotificationListener = (record: KanbanNotificationRecord) => void;
export declare class KanbanDesktopNotificationDispatcher {
    private preferences;
    private readonly history;
    private readonly listeners;
    private readonly lastNotifiedPerTask;
    private static readonly MAX_HISTORY;
    private static readonly TASK_COOLDOWN_MS;
    constructor(initialPreferences?: Partial<KanbanNotificationPreferences>);
    /**
     * Updates notification preferences.
     */
    updatePreferences(updates: Partial<KanbanNotificationPreferences>): KanbanNotificationPreferences;
    /**
     * Retrieves active notification preferences.
     */
    getPreferences(): KanbanNotificationPreferences;
    /**
     * Subscribes a listener to emitted notifications.
     */
    subscribe(listener: NotificationListener): () => void;
    /**
     * Dispatches a notification event across configured channels.
     */
    dispatch(event: Omit<KanbanNotificationEvent, "id" | "timestampMs"> & {
        id?: string;
        timestampMs?: number;
    }): Promise<{
        dispatched: boolean;
        record?: KanbanNotificationRecord;
        reason?: string;
    }>;
    /**
     * Retrieves notification history.
     */
    getHistory(options?: {
        unreadOnly?: boolean;
        limit?: number;
    }): readonly KanbanNotificationRecord[];
    /**
     * Marks a notification as read.
     */
    markAsRead(notificationId: string): boolean;
    /**
     * Marks all notifications as read.
     */
    markAllAsRead(): number;
    /**
     * Clears notification history.
     */
    clearHistory(): void;
    /**
     * Native OS Desktop Notification dispatcher using platform-specific commands.
     */
    private emitNativeOsNotification;
    /**
     * Emits terminal notifications via OSC 99 / OSC 777 and ASCII Bell.
     */
    private emitTerminalEscape;
    private isUrgencySufficient;
    private escapeShellArg;
}
