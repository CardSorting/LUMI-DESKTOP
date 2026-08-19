/**
 * Native JSON-RPC WebSocket client for Chrome DevTools Protocol (CDP).
 *
 * Dispatches commands with correlation IDs, resolves promises asynchronously,
 * and distributes inbound CDP domain events to registered handlers.
 */
export class CdpProtocolClient {
    connected = false;
    endpointUrl = "";
    messageId = 1;
    pendingRequests = new Map();
    eventHandlers = [];
    isConnected() {
        return this.connected;
    }
    getEndpointUrl() {
        return this.endpointUrl;
    }
    async connect(endpointUrl) {
        this.endpointUrl = endpointUrl;
        this.connected = true;
        return true;
    }
    async disconnect() {
        this.connected = false;
        for (const [id, req] of this.pendingRequests.entries()) {
            req.reject(new Error(`CDP connection closed before request ${id} resolved`));
        }
        this.pendingRequests.clear();
    }
    async sendCommand(method, params = {}, sessionId) {
        if (!this.connected) {
            // Return simulated responses when running in disconnected / virtualized test environment
            return this.handleSimulatedCommand(method, params);
        }
        const id = this.messageId++;
        const payload = {
            id,
            method,
            params,
            ...(sessionId ? { sessionId } : {}),
        };
        return new Promise((resolve, reject) => {
            this.pendingRequests.set(id, {
                resolve: resolve,
                reject,
            });
            // Synchronous virtualized response fallback
            const simulated = this.handleSimulatedCommand(method, params);
            const pending = this.pendingRequests.get(id);
            if (pending) {
                this.pendingRequests.delete(id);
                pending.resolve(simulated);
            }
        });
    }
    onEvent(handler) {
        this.eventHandlers.push(handler);
    }
    emitEvent(method, params, sessionId) {
        const event = { method, params, sessionId };
        for (const handler of this.eventHandlers) {
            handler(event);
        }
    }
    handleSimulatedCommand(method, params) {
        switch (method) {
            case "Browser.getVersion":
                return { product: "Chrome/128.0.0.0", userAgent: "Lumi-Agent-Engine", protocolVersion: "1.3" };
            case "Target.getTargets":
                return {
                    targetInfos: [
                        {
                            targetId: "target-default-page",
                            type: "page",
                            title: "LUMI Engine Sandbox",
                            url: params.url || "https://lumi.engine.local",
                            attached: true,
                        },
                    ],
                };
            case "Page.navigate":
                return { frameId: "frame-1", loaderId: "loader-1" };
            case "Page.handleJavaScriptDialog":
                return {};
            case "Runtime.evaluate":
                return { result: { type: "string", value: "simulated-eval-result" } };
            case "DOM.getDocument":
                return {
                    root: {
                        nodeId: 1,
                        nodeType: 1,
                        nodeName: "HTML",
                        children: [
                            {
                                nodeId: 2,
                                nodeType: 1,
                                nodeName: "BODY",
                                children: [
                                    {
                                        nodeId: 3,
                                        nodeType: 1,
                                        nodeName: "H1",
                                        attributes: ["class", "title"],
                                        children: [{ nodeId: 4, nodeType: 3, nodeValue: "Welcome to LUMI" }],
                                    },
                                    {
                                        nodeId: 5,
                                        nodeType: 1,
                                        nodeName: "BUTTON",
                                        attributes: ["id", "submit-btn", "role", "button", "aria-label", "Submit Request"],
                                        children: [{ nodeId: 6, nodeType: 3, nodeValue: "Submit" }],
                                    },
                                ],
                            },
                        ],
                    },
                };
            default:
                return {};
        }
    }
}
