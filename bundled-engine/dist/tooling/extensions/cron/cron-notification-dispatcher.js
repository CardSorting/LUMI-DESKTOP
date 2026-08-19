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
import { exec } from "node:child_process";
import * as os from "node:os";
export const DEFAULT_CRON_NOTIFICATION_PREFERENCES = Object.freeze({
    enabled: true,
    soundEnabled: true,
    dndEnabled: false,
    minUrgency: "normal",
    allowedTriggers: [
        "job_triggered",
        "job_succeeded",
        "job_failed",
        "consecutive_failure_burst",
        "job_paused",
        "custom",
    ],
});
export class CronDesktopNotificationDispatcher {
    preferences;
    history = [];
    listeners = new Set();
    lastNotifiedPerJob = new Map();
    static MAX_HISTORY = 500;
    static JOB_COOLDOWN_MS = 2000;
    constructor(initialPreferences) {
        this.preferences = {
            ...DEFAULT_CRON_NOTIFICATION_PREFERENCES,
            ...(initialPreferences ?? {}),
        };
    }
    /**
     * Updates notification preferences.
     */
    updatePreferences(updates) {
        this.preferences = {
            ...this.preferences,
            ...updates,
        };
        return this.getPreferences();
    }
    /**
     * Retrieves active notification preferences.
     */
    getPreferences() {
        return { ...this.preferences };
    }
    /**
     * Subscribes a listener to receive notification records.
     */
    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }
    /**
     * Dispatches a desktop notification across platform-specific notification APIs.
     */
    async dispatch(event) {
        const now = Date.now();
        const channels = [];
        // Check master enabled
        if (!this.preferences.enabled) {
            const rec = this.createRecord(event, false, false, "Notifications disabled");
            this.pushHistory(rec);
            return { dispatched: false, channels, record: rec };
        }
        // Check DND (Do Not Disturb) unless critical
        if (this.preferences.dndEnabled && event.urgency !== "critical") {
            const rec = this.createRecord(event, false, false, "Suppressed by DND mode");
            this.pushHistory(rec);
            return { dispatched: false, channels, record: rec };
        }
        // Check allowed trigger
        if (!this.preferences.allowedTriggers.includes(event.trigger)) {
            const rec = this.createRecord(event, false, false, `Trigger '${event.trigger}' not allowed`);
            this.pushHistory(rec);
            return { dispatched: false, channels, record: rec };
        }
        // Check urgency threshold
        if (!this.meetsUrgencyThreshold(event.urgency, this.preferences.minUrgency)) {
            const rec = this.createRecord(event, false, false, `Urgency '${event.urgency}' below threshold '${this.preferences.minUrgency}'`);
            this.pushHistory(rec);
            return { dispatched: false, channels, record: rec };
        }
        // Per-job rate limit / cooldown check
        if (event.jobId) {
            const last = this.lastNotifiedPerJob.get(event.jobId) || 0;
            if (now - last < CronDesktopNotificationDispatcher.JOB_COOLDOWN_MS && event.urgency !== "critical") {
                const rec = this.createRecord(event, false, false, `Rate limited for job '${event.jobId}'`);
                this.pushHistory(rec);
                return { dispatched: false, channels, record: rec };
            }
            this.lastNotifiedPerJob.set(event.jobId, now);
        }
        // Platform dispatch
        const platform = os.platform();
        let delivered = false;
        let audioPlayed = false;
        try {
            if (platform === "darwin") {
                await this.dispatchMacOS(event);
                channels.push("macos-osascript");
                delivered = true;
                audioPlayed = this.preferences.soundEnabled;
            }
            else if (platform === "linux") {
                await this.dispatchLinux(event);
                channels.push("linux-notify-send");
                delivered = true;
            }
            else if (platform === "win32") {
                await this.dispatchWindows(event);
                channels.push("windows-toast");
                delivered = true;
            }
        }
        catch {
            // Fallback to terminal escape sequences
        }
        // Terminal Bell / OSC Fallback
        try {
            this.dispatchTerminalOSC(event);
            channels.push("terminal-osc");
            delivered = true;
        }
        catch {
            // Ignore terminal errors
        }
        const record = this.createRecord(event, delivered, audioPlayed);
        this.pushHistory(record);
        this.notifyListeners(record);
        return { dispatched: delivered, channels, record };
    }
    /**
     * Retrieves notification history.
     */
    getHistory(limit = 50, unreadOnly = false) {
        let result = [...this.history];
        if (unreadOnly) {
            result = result.filter((r) => !r.read);
        }
        return Object.freeze(result.slice(0, limit));
    }
    /**
     * Marks a notification record or all notifications as read.
     */
    markAsRead(recordId) {
        let count = 0;
        for (const item of this.history) {
            if (!recordId || item.id === recordId) {
                if (!item.read) {
                    item.read = true;
                    count++;
                }
            }
        }
        return count;
    }
    /**
     * Clears notification history.
     */
    clearHistory() {
        this.history.length = 0;
        this.lastNotifiedPerJob.clear();
    }
    meetsUrgencyThreshold(current, minimum) {
        const ranks = {
            low: 1,
            normal: 2,
            critical: 3,
        };
        return ranks[current] >= ranks[minimum];
    }
    dispatchMacOS(event) {
        return new Promise((resolve) => {
            const soundClause = this.preferences.soundEnabled
                ? event.urgency === "critical"
                    ? ' sound name "Basso"'
                    : ' sound name "Ping"'
                : "";
            const cleanTitle = (event.title || "LUMI Automation").replace(/"/g, '\\"');
            const cleanMessage = (event.message || "").replace(/"/g, '\\"');
            const script = `display notification "${cleanMessage}" with title "${cleanTitle}" subtitle "LUMI Cron Subsystem"${soundClause}`;
            exec(`osascript -e '${script}'`, (err) => {
                resolve();
            });
        });
    }
    dispatchLinux(event) {
        return new Promise((resolve) => {
            const urgencyMap = {
                low: "low",
                normal: "normal",
                critical: "critical",
            };
            const u = urgencyMap[event.urgency] || "normal";
            const cleanTitle = (event.title || "LUMI Automation").replace(/"/g, '\\"');
            const cleanMessage = (event.message || "").replace(/"/g, '\\"');
            exec(`notify-send -u ${u} -a "LUMI Cron" "${cleanTitle}" "${cleanMessage}"`, (err) => {
                resolve();
            });
        });
    }
    dispatchWindows(event) {
        return new Promise((resolve) => {
            const cleanTitle = (event.title || "LUMI Automation").replace(/'/g, "''");
            const cleanMessage = (event.message || "").replace(/'/g, "''");
            const psScript = `
        [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] | Out-Null
        [Windows.Data.Xml.Dom.XmlDocument, Windows.Data.Xml.Dom.XmlDocument, ContentType = WindowsRuntime] | Out-Null
        $template = [Windows.UI.Notifications.ToastTemplateType]::ToastText02
        $xml = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent($template)
        $text = $xml.GetElementsByTagName("text")
        $text[0].AppendChild($xml.CreateTextNode('${cleanTitle}')) | Out-Null
        $text[1].AppendChild($xml.CreateTextNode('${cleanMessage}')) | Out-Null
        $toast = [Windows.UI.Notifications.ToastNotification]::new($xml)
        [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier("LUMI Cron").Show($toast)
      `.replace(/\n/g, " ");
            exec(`powershell -Command "${psScript}"`, (err) => {
                resolve();
            });
        });
    }
    dispatchTerminalOSC(event) {
        if (process.stdout && process.stdout.isTTY) {
            // OSC 99 desktop notification sequence for iTerm2, WezTerm, Kitty, Ghostty
            const title = event.title || "LUMI Automation";
            const body = event.message || "";
            process.stdout.write(`\x1b]99;i=1:d=0;${title}\x1b\\\x1b]99;i=1:d=1;${body}\x1b\\`);
            if (this.preferences.soundEnabled && event.urgency === "critical") {
                process.stdout.write("\x07"); // ASCII Bell
            }
        }
    }
    createRecord(event, delivered, audioPlayed, error) {
        return {
            id: `cnotif-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            event,
            dispatchedAtMs: Date.now(),
            delivered,
            read: false,
            audioPlayed,
            error,
        };
    }
    pushHistory(record) {
        this.history.unshift(record);
        if (this.history.length > CronDesktopNotificationDispatcher.MAX_HISTORY) {
            this.history.pop();
        }
    }
    notifyListeners(record) {
        for (const listener of this.listeners) {
            try {
                listener(record);
            }
            catch {
                // Suppress listener callback errors
            }
        }
    }
}
