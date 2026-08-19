/**
 * broccoli-skills-sync-substrate.ts
 *
 * In-memory Broccolidb substrate repository maintaining content-addressed sync objects
 * (blobs, trees, commits), ref tables (refs/user/<owner>/HEAD), sync manifests, and
 * active merge conflict ledgers (Phase 112 / ADR-088 / Target #45).
 */
import { SYNC_WIRE_VERSION, } from "../../../core/contracts/skills-sync.contracts.js";
export class BroccoliSkillsSyncSubstrate {
    objects = new Map();
    refs = new Map(); // refPath -> commitHash
    manifest = {
        version: SYNC_WIRE_VERSION,
        owner: "default_owner",
        skills: [],
    };
    activeConflicts = [];
    totalPushes = 0;
    totalPulls = 0;
    totalMerges = 0;
    constructor(owner = "default_owner") {
        this.manifest = {
            version: SYNC_WIRE_VERSION,
            owner,
            skills: [],
        };
    }
    // Object Store Operations
    putObject(obj) {
        this.objects.set(obj.hash, obj);
    }
    getObject(hash) {
        return this.objects.get(hash);
    }
    hasObject(hash) {
        return this.objects.has(hash);
    }
    listObjects() {
        return Array.from(this.objects.values());
    }
    // Ref Head Management (CAS)
    getRef(refPath) {
        return this.refs.get(refPath);
    }
    setRef(refPath, commitHash) {
        this.refs.set(refPath, commitHash);
    }
    /**
     * Atomic Compare-And-Swap on ref head.
     */
    compareAndSwapRef(refPath, expectedOldHash, newHash) {
        const current = this.refs.get(refPath);
        if (current !== expectedOldHash) {
            return false;
        }
        this.refs.set(refPath, newHash);
        return true;
    }
    // Manifest Operations
    getManifest() {
        return { ...this.manifest, skills: [...this.manifest.skills] };
    }
    setManifest(manifest) {
        this.manifest = { ...manifest, skills: [...manifest.skills] };
    }
    updateSkillManifestEntry(entry) {
        const idx = this.manifest.skills.findIndex((s) => s.skillName === entry.skillName);
        if (idx >= 0) {
            const skills = [...this.manifest.skills];
            skills[idx] = entry;
            this.manifest = { ...this.manifest, skills };
        }
        else {
            this.manifest = {
                ...this.manifest,
                skills: [...this.manifest.skills, entry],
            };
        }
    }
    getSkillManifestEntry(skillName) {
        return this.manifest.skills.find((s) => s.skillName === skillName);
    }
    // Conflict Management
    setConflicts(conflicts) {
        this.activeConflicts.length = 0;
        this.activeConflicts.push(...conflicts);
    }
    getConflicts() {
        return [...this.activeConflicts];
    }
    resolveConflict(skillName, filePath) {
        const idx = this.activeConflicts.findIndex((c) => c.skillName === skillName && c.filePath === filePath);
        if (idx >= 0) {
            this.activeConflicts.splice(idx, 1);
            return true;
        }
        return false;
    }
    clearConflicts() {
        this.activeConflicts.length = 0;
    }
    // Metrics & Stats
    recordPush() {
        this.totalPushes++;
    }
    recordPull() {
        this.totalPulls++;
    }
    recordMerge() {
        this.totalMerges++;
    }
    getMetrics() {
        return {
            totalObjects: this.objects.size,
            totalRefs: this.refs.size,
            manifestSkillsCount: this.manifest.skills.length,
            activeConflictsCount: this.activeConflicts.length,
            totalPushes: this.totalPushes,
            totalPulls: this.totalPulls,
            totalMerges: this.totalMerges,
        };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            currentHead: this.refs.get(`refs/user/${this.manifest.owner}/HEAD`),
            objects: Array.from(this.objects.values()),
            manifest: { ...this.manifest, skills: [...this.manifest.skills] },
            conflicts: [...this.activeConflicts],
        };
    }
    restoreSnapshot(snapshot) {
        this.objects.clear();
        for (const obj of snapshot.objects) {
            this.objects.set(obj.hash, obj);
        }
        this.refs.clear();
        if (snapshot.currentHead) {
            this.refs.set(`refs/user/${snapshot.manifest.owner}/HEAD`, snapshot.currentHead);
        }
        this.manifest = { ...snapshot.manifest, skills: [...snapshot.manifest.skills] };
        this.activeConflicts.length = 0;
        this.activeConflicts.push(...snapshot.conflicts);
    }
    clear() {
        this.objects.clear();
        this.refs.clear();
        this.manifest = { version: SYNC_WIRE_VERSION, owner: this.manifest.owner, skills: [] };
        this.activeConflicts.length = 0;
        this.totalPushes = 0;
        this.totalPulls = 0;
        this.totalMerges = 0;
    }
}
