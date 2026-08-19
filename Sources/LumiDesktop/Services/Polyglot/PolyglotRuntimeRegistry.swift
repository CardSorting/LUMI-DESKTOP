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
        "raylib_cpp": PolyglotRuntimeConfig(
            id: "raylib_cpp",
            name: "Raylib 5.0 & C++ WASM",
            language: "C++ 20 / WebAssembly",
            framework: "Raylib 5.0 + WebGL2 Canvas",
            headerScriptTags: "",
            wasmDependencies: ["raylib_app.wasm"],
            description: "High-performance C++ game programming substrate with Raylib graphics, audio, and physics pipelines"
        ),
        "phaser_game": PolyglotRuntimeConfig(
            id: "phaser_game",
            name: "Phaser 3 Arcade Game",
            language: "JavaScript / TypeScript",
            framework: "Phaser 3.60 Arcade Physics",
            headerScriptTags: """
            <script src="https://cdnjs.cloudflare.com/ajax/libs/phaser/3.60.0/phaser.min.js"></script>
            """,
            wasmDependencies: [],
            description: "World-class 2D game framework featuring arcade physics, tilemaps, particle emitters, and sound"
        ),
        "godot_web": PolyglotRuntimeConfig(
            id: "godot_web",
            name: "Godot 4 WebGL Engine",
            language: "GDScript / C++ WASM",
            framework: "Godot 4 Web Node Graph",
            headerScriptTags: "",
            wasmDependencies: ["godot.wasm"],
            description: "Industry-standard open-source game engine with Node hierarchy, GDScript logic, and WebGL2 rendering"
        ),
        "kaboom_game": PolyglotRuntimeConfig(
            id: "kaboom_game",
            name: "Kaboom.js 2D Retro Game",
            language: "JavaScript",
            framework: "Kaboom.js v3000",
            headerScriptTags: """
            <script src="https://unpkg.com/kaboom@3000.0.1/dist/kaboom.js"></script>
            """,
            wasmDependencies: [],
            description: "Fast, fun retro 2D platformer and arcade game framework with built-in component physics"
        ),
        "pixi_js": PolyglotRuntimeConfig(
            id: "pixi_js",
            name: "Pixi.js 2D WebGL Engine",
            language: "JavaScript / GLSL",
            framework: "Pixi.js v7.3",
            headerScriptTags: """
            <script src="https://cdnjs.cloudflare.com/ajax/libs/pixi.js/7.3.2/pixi.min.js"></script>
            """,
            wasmDependencies: [],
            description: "Ultra-fast 2D WebGL sprite batching, custom shader filters, and hardware acceleration"
        ),
        "babylon_3d": PolyglotRuntimeConfig(
            id: "babylon_3d",
            name: "Babylon.js 3D PBR Engine",
            language: "JavaScript / WebGL2",
            framework: "Babylon.js v6.27",
            headerScriptTags: """
            <script src="https://cdn.babylonjs.com/babylon.js"></script>
            <script src="https://cdn.babylonjs.com/loaders/babylonjs.loaders.min.js"></script>
            """,
            wasmDependencies: [],
            description: "Next-generation 3D game engine with PBR materials, shadows, physics engines, and post-processing"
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

        if lower.contains("raylib") || lower.contains("c++") || archetype == .raylibCpp {
            return runtimes["raylib_cpp"]!
        } else if lower.contains("godot") || archetype == .godotWeb {
            return runtimes["godot_web"]!
        } else if lower.contains("phaser") || archetype == .phaserGame {
            return runtimes["phaser_game"]!
        } else if lower.contains("kaboom") || archetype == .kaboomGame {
            return runtimes["kaboom_game"]!
        } else if lower.contains("pixi") || archetype == .pixiJs {
            return runtimes["pixi_js"]!
        } else if lower.contains("babylon") || archetype == .babylon3d {
            return runtimes["babylon_3d"]!
        } else if lower.contains("python") || lower.contains("pandas") || lower.contains("numpy") || lower.contains("dataframe") || archetype == .pythonDataScience {
            return runtimes["python_pyodide"]!
        } else if lower.contains("react") || lower.contains("jsx") || lower.contains("next") || archetype == .reactApp {
            return runtimes["react"]!
        } else if lower.contains("vue") || lower.contains("nuxt") || archetype == .vueApp {
            return runtimes["vue"]!
        } else if lower.contains("ai") || lower.contains("embedding") || lower.contains("transformer") || lower.contains("sentiment") || archetype == .localAiMl {
            return runtimes["ai_transformers"]!
        } else if lower.contains("sql") || lower.contains("sqlite") || lower.contains("query") || archetype == .sqliteDatabase {
            return runtimes["sqlite_wasm"]!
        } else if lower.contains("3d") || lower.contains("three") || lower.contains("space") || archetype == .game3d {
            return runtimes["threejs_3d"]!
        } else if lower.contains("graphql") || lower.contains("apollo") || archetype == .graphQLApi {
            return runtimes["graphql"]!
        } else {
            return runtimes["react"]!
        }
    }
}
