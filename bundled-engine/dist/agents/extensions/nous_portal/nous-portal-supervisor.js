/**
 * Supervisor for Native Nous Portal Provider Subsystem
 * Subsystem: Target #73 / ADR-116
 */
import { BroccoliNousPortalSubstrate } from "../../../sessions/extensions/nous_portal/broccoli-nous-portal-substrate.js";
import { DeterministicNousPortalEngine } from "./deterministic-nous-portal-engine.js";
export class NousPortalSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    getAccount() {
        return this.substrate.getAccountInfo();
    }
    setAccount(account) {
        this.substrate.setAccountInfo(account);
    }
    startDeviceLogin(portalUrl) {
        return this.engine.initiateDeviceLogin({ portalUrl });
    }
    completeDeviceLogin(deviceCode, options) {
        return this.engine.exchangeDeviceToken(deviceCode, options);
    }
    async invokeModel(payload) {
        return this.engine.executeChatCompletion(payload);
    }
    listModels() {
        return this.engine.getAvailableModels();
    }
    async fetchRemoteModels(options) {
        return this.engine.fetchDynamicModels(options);
    }
    checkToolPool(category) {
        return this.engine.checkToolPoolEntitlement(category);
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
}
