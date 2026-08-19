/**
 * wake-word-supervisor.ts
 *
 * Master supervisor coordinating streaming audio intake, detector state machine,
 * voice output pause/resume hooks, and in-memory substrate tracking
 * (Phase 121 / ADR-097 / Target #54).
 */
export class WakeWordSupervisor {
    substrate;
    detector;
    constructor(substrate, detector) {
        this.substrate = substrate;
        this.detector = detector;
    }
    feedAudio(chunk) {
        const config = this.substrate.getConfig();
        const currentState = this.substrate.getState();
        const result = this.detector.feedPcmFrame(chunk, config, currentState);
        this.substrate.recordFrame(result);
        if (result.triggered) {
            this.substrate.setState("triggered");
        }
        return result;
    }
    configure(updates) {
        this.substrate.setConfig(updates);
        this.detector.reset();
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    startListening() {
        this.detector.reset();
        this.substrate.setState("listening");
    }
    pause() {
        this.substrate.setState("paused");
    }
    resume() {
        this.substrate.setState("listening");
    }
    mute() {
        this.substrate.setState("muted");
    }
    unmute() {
        this.substrate.setState("listening");
    }
    reset() {
        this.detector.reset();
        this.substrate.clear();
    }
    getState() {
        return this.substrate.getState();
    }
    getHistory() {
        return this.substrate.getHistory();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    isDeadMic() {
        // 125 frames of silence at 80ms/frame corresponds to 10 seconds of zero audio
        return this.detector.getSilentFramesStreak() >= 125;
    }
}
