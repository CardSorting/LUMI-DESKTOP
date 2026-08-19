/**
 * broccoli-lsp-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for document versioning,
 * semantic AST symbol indexing, and delta diagnostic tracking.
 */
import { DeterministicLspEngine } from "../../../tooling/extensions/lsp/deterministic-lsp-engine.js";
export class BroccoliLspSubstrate {
    documents = new Map();
    baselineDiagnostics = new Map();
    engine;
    constructor(engine) {
        this.engine = engine ?? new DeterministicLspEngine();
    }
    openOrUpdateDocument(uri, content) {
        const existing = this.documents.get(uri);
        const version = existing ? existing.version + 1 : 1;
        const symbols = this.engine.extractSymbols(content, uri);
        const diagnostics = this.engine.inspectDiagnostics(content);
        const docState = {
            uri,
            version,
            content,
            diagnostics,
            symbols,
            lastUpdated: Date.now(),
        };
        this.documents.set(uri, docState);
        return docState;
    }
    getDocument(uri) {
        return this.documents.get(uri);
    }
    getAllDocuments() {
        const map = new Map();
        for (const [uri, doc] of this.documents) {
            map.set(uri, doc.content);
        }
        return map;
    }
    snapshotBaseline(uri) {
        const doc = this.documents.get(uri);
        this.baselineDiagnostics.set(uri, doc ? [...doc.diagnostics] : []);
    }
    getDeltaDiagnostics(uri) {
        const doc = this.documents.get(uri);
        if (!doc)
            return [];
        const baseline = this.baselineDiagnostics.get(uri) || [];
        const baselineMessages = new Set(baseline.map((d) => `${d.range.start.line}:${d.message}`));
        return doc.diagnostics.filter((d) => !baselineMessages.has(`${d.range.start.line}:${d.message}`));
    }
    getDiagnostics(uri) {
        if (uri) {
            const doc = this.documents.get(uri);
            return doc ? doc.diagnostics : [];
        }
        const all = [];
        for (const doc of this.documents.values()) {
            all.push(...doc.diagnostics);
        }
        return all;
    }
    searchWorkspaceSymbols(query) {
        const norm = query.toLowerCase().trim();
        const results = [];
        for (const doc of this.documents.values()) {
            for (const sym of doc.symbols) {
                if (!norm || sym.name.toLowerCase().includes(norm)) {
                    results.push(sym);
                }
            }
        }
        return results;
    }
    captureSnapshot() {
        return {
            documents: Array.from(this.documents.values()).map((d) => ({
                ...d,
                diagnostics: [...d.diagnostics],
                symbols: [...d.symbols],
            })),
            totalDocuments: this.documents.size,
            totalDiagnostics: Array.from(this.documents.values()).reduce((acc, d) => acc + d.diagnostics.length, 0),
            timestamp: Date.now(),
        };
    }
    restoreSnapshot(snapshot) {
        this.documents.clear();
        this.baselineDiagnostics.clear();
        for (const doc of snapshot.documents) {
            this.documents.set(doc.uri, {
                ...doc,
                diagnostics: [...doc.diagnostics],
                symbols: [...doc.symbols],
            });
        }
    }
    clear() {
        this.documents.clear();
        this.baselineDiagnostics.clear();
    }
}
