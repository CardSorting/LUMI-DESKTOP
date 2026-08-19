import Foundation

public struct PolyglotRuntimeConfig: Identifiable, Hashable, Sendable {
    public let id: String
    public let name: String
    public let language: String
    public let framework: String
    public let headerScriptTags: String
    public let wasmDependencies: [String]
    public let description: String
}

/// Catalog of all polyglot runtimes supported natively by LUMI Desktop's Headless Sandbox.
public final class PolyglotRuntimeRegistry: Sendable {
    public static let shared = PolyglotRuntimeRegistry()

    public let runtimes: [String: PolyglotRuntimeConfig] = [
        "react": PolyglotRuntimeConfig(
            id: "react",
            name: "React 18 & JSX Standalone",
            language: "JavaScript / JSX",
            framework: "React 18.2 + Babel",
            headerScriptTags: """
            <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
            <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
            <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
            """,
            wasmDependencies: [],
            description: "Modern component-driven UI with state hooks, virtual DOM, and live JSX transpilation"
        ),
        "vue": PolyglotRuntimeConfig(
            id: "vue",
            name: "Vue 3 Composition API",
            language: "JavaScript",
            framework: "Vue 3.3 ESM",
            headerScriptTags: """
            <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
            """,
            wasmDependencies: [],
            description: "Progressive reactive framework with single-file reactivity, watchers, and computed props"
        ),
        "python_pyodide": PolyglotRuntimeConfig(
            id: "python_pyodide",
            name: "Python 3 & Pyodide WASM",
            language: "Python 3.11 (WASM)",
            framework: "Pyodide + NumPy + Pandas",
            headerScriptTags: """
            <script src="https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js"></script>
            """,
            wasmDependencies: ["pyodide.asm.wasm", "pyodide.asm.data"],
            description: "Real in-browser Python 3 execution engine supporting Pandas dataframes and scientific computing"
        ),
        "ai_transformers": PolyglotRuntimeConfig(
            id: "ai_transformers",
            name: "Transformers.js & ONNX AI",
            language: "JavaScript / WASM",
            framework: "Transformers.js + ONNX Runtime",
            headerScriptTags: """
            <script type="module" src="https://cdn.jsdelivr.net/npm/@xenova/transformers@2.14.0"></script>
            """,
            wasmDependencies: ["ort-wasm-simd.wasm"],
            description: "Client-side neural network embeddings, sentiment analysis, and tokenizers without external APIs"
        ),
        "sqlite_wasm": PolyglotRuntimeConfig(
            id: "sqlite_wasm",
            name: "SQLite WASM Relational Database",
            language: "SQL & JavaScript",
            framework: "sql.js (SQLite 3.42 WASM)",
            headerScriptTags: """
            <script src="https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/sql-wasm.js"></script>
            """,
            wasmDependencies: ["sql-wasm.wasm"],
            description: "Full relational SQLite database running inside the client browser with persistence & binary export"
        ),
        "threejs_3d": PolyglotRuntimeConfig(
            id: "threejs_3d",
            name: "Three.js 3D & Physics WebGL",
            language: "WebGL / GLSL / JS",
            framework: "Three.js r128 + OrbitControls",
            headerScriptTags: """
            <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
            <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>
            """,
            wasmDependencies: [],
            description: "3D scene graph, lighting, mesh shaders, particle systems, and camera controllers"
        ),
        "graphql": PolyglotRuntimeConfig(
            id: "graphql",
            name: "GraphQL & Apollo Client Schema",
            language: "GraphQL / TypeScript",
            framework: "GraphQL.js + Visual Explorer",
            headerScriptTags: """
            <script src="https://cdn.jsdelivr.net/npm/graphql@16.8.1/index.min.js"></script>
            """,
            wasmDependencies: [],
            description: "Declarative query schema, field resolvers, mutations, and embedded query console"
        )
    ]

    private init() {}

    /// Resolves the optimal runtime configuration for a requested archetype or user prompt.
    public func resolveRuntime(for prompt: String, archetype: ProductArchetype) -> PolyglotRuntimeConfig {
        let lower = prompt.lowercased()

        if lower.contains("python") || lower.contains("pandas") || lower.contains("numpy") || lower.contains("dataframe") || archetype == .pythonDataScience {
            return runtimes["python_pyodide"]!
        } else if lower.contains("react") || lower.contains("jsx") || lower.contains("next") || archetype == .reactApp {
            return runtimes["react"]!
        } else if lower.contains("vue") || lower.contains("nuxt") || archetype == .vueApp {
            return runtimes["vue"]!
        } else if lower.contains("ai") || lower.contains("embedding") || lower.contains("transformer") || lower.contains("sentiment") || archetype == .localAiMl {
            return runtimes["ai_transformers"]!
        } else if lower.contains("sql") || lower.contains("sqlite") || lower.contains("query") || archetype == .sqliteDatabase {
            return runtimes["sqlite_wasm"]!
        } else if lower.contains("3d") || lower.contains("three") || lower.contains("simulation") || lower.contains("space") || archetype == .game3d {
            return runtimes["threejs_3d"]!
        } else if lower.contains("graphql") || lower.contains("apollo") || archetype == .graphQLApi {
            return runtimes["graphql"]!
        } else {
            return runtimes["react"]!
        }
    }
}
