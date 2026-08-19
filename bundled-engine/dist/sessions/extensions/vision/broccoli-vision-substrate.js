/**
 * broccoli-vision-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for multimodal media blobs,
 * inspection history, and generated image artifacts.
 */
import * as crypto from "node:crypto";
export class BroccoliVisionSubstrate {
    sessions = new Map();
    mediaBlobStore = new Map();
    maxInspectionsPerSession;
    constructor(maxInspectionsPerSession = 128) {
        this.maxInspectionsPerSession = maxInspectionsPerSession;
    }
    getOrCreateSession(sessionId) {
        let session = this.sessions.get(sessionId);
        if (!session) {
            session = {
                sessionId,
                inspectedImages: [],
                generatedImages: [],
                lastUpdated: Date.now(),
            };
            this.sessions.set(sessionId, session);
        }
        return session;
    }
    recordInspection(sessionId, result) {
        const session = this.getOrCreateSession(sessionId);
        const updated = [...session.inspectedImages, result];
        if (updated.length > this.maxInspectionsPerSession) {
            updated.shift();
        }
        this.sessions.set(sessionId, {
            ...session,
            inspectedImages: updated,
            lastUpdated: Date.now(),
        });
    }
    recordGeneration(sessionId, result) {
        const session = this.getOrCreateSession(sessionId);
        const updated = [...session.generatedImages, result];
        if (updated.length > this.maxInspectionsPerSession) {
            updated.shift();
        }
        this.sessions.set(sessionId, {
            ...session,
            generatedImages: updated,
            lastUpdated: Date.now(),
        });
    }
    storeMediaBlob(data) {
        const hash = crypto.createHash("sha256").update(data).digest("hex");
        if (!this.mediaBlobStore.has(hash)) {
            this.mediaBlobStore.set(hash, data);
        }
        return hash;
    }
    getMediaBlob(hash) {
        return this.mediaBlobStore.get(hash);
    }
    listInspections(sessionId) {
        const session = this.sessions.get(sessionId);
        return session ? session.inspectedImages : [];
    }
    listGenerations(sessionId) {
        const session = this.sessions.get(sessionId);
        return session ? session.generatedImages : [];
    }
    captureSnapshot() {
        return {
            activeSessions: Array.from(this.sessions.values()).map((s) => ({
                ...s,
                inspectedImages: [...s.inspectedImages],
                generatedImages: [...s.generatedImages],
            })),
            totalInspections: Array.from(this.sessions.values()).reduce((acc, s) => acc + s.inspectedImages.length, 0),
            totalGenerations: Array.from(this.sessions.values()).reduce((acc, s) => acc + s.generatedImages.length, 0),
            timestamp: Date.now(),
        };
    }
    restoreSnapshot(snapshot) {
        this.sessions.clear();
        for (const s of snapshot.activeSessions) {
            this.sessions.set(s.sessionId, {
                ...s,
                inspectedImages: [...s.inspectedImages],
                generatedImages: [...s.generatedImages],
            });
        }
    }
    clear() {
        this.sessions.clear();
        this.mediaBlobStore.clear();
    }
}
