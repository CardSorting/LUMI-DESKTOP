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

/// Catalog of all game engine runtimes supported natively by LUMI AI Game Studio.
public final class PolyglotRuntimeRegistry: Sendable {
    public static let shared = PolyglotRuntimeRegistry()

    public let runtimes: [String: PolyglotRuntimeConfig] = [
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
        "raylib_cpp": PolyglotRuntimeConfig(
            id: "raylib_cpp",
            name: "Raylib 5.0 & C++ WASM",
            language: "C++ 20 / WebAssembly",
            framework: "Raylib 5.0 + WebGL2 Canvas",
            headerScriptTags: "",
            wasmDependencies: ["raylib_app.wasm"],
            description: "High-performance C++ game programming substrate with Raylib graphics, audio, and physics pipelines"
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
        "arcade_synth": PolyglotRuntimeConfig(
            id: "arcade_synth",
            name: "2D Arcade & WebAudio Synth",
            language: "Canvas 2D / WebAudio API",
            framework: "Custom Canvas2D + Chiptune Audio",
            headerScriptTags: "",
            wasmDependencies: [],
            description: "Zero-dependency pure Canvas2D arcade engine with procedural real-time WebAudio chiptune synthesizer"
        ),
        "isometric_rpg": PolyglotRuntimeConfig(
            id: "isometric_rpg",
            name: "2D Isometric RPG Engine",
            language: "JavaScript / Canvas2D",
            framework: "Isometric Grid Engine + State Manager",
            headerScriptTags: "",
            wasmDependencies: [],
            description: "Isometric tilemap renderer with grid coordinate projection, hero movement, and procedural dungeon generation"
        ),
        "space_combat": PolyglotRuntimeConfig(
            id: "space_combat",
            name: "3D Space Combat Simulator",
            language: "WebGL / Three.js / WebAudio",
            framework: "Three.js r128 Flight Simulator",
            headerScriptTags: """
            <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
            """,
            wasmDependencies: [],
            description: "6DOF space flight simulation with laser physics, asteroid field generators, and cockpit HUD shaders"
        )
    ]

    private init() {}

    /// Resolves the optimal game engine runtime configuration for a requested archetype or user prompt.
    public func resolveRuntime(for prompt: String, archetype: ProductArchetype) -> PolyglotRuntimeConfig {
        let lower = prompt.lowercased()

        if lower.contains("raylib") || lower.contains("c++") || archetype == .raylibCpp {
            return runtimes["raylib_cpp"]!
        } else if lower.contains("godot") || archetype == .godotWeb {
            return runtimes["godot_web"]!
        } else if lower.contains("phaser") || archetype == .phaserGame {
            return runtimes["phaser_game"]!
        } else if lower.contains("kaboom") || lower.contains("retro") || lower.contains("pixel") || archetype == .kaboomGame {
            return runtimes["kaboom_game"]!
        } else if lower.contains("pixi") || lower.contains("bullet") || archetype == .pixiJs {
            return runtimes["pixi_js"]!
        } else if lower.contains("babylon") || archetype == .babylon3d {
            return runtimes["babylon_3d"]!
        } else if lower.contains("isometric") || lower.contains("rpg") || lower.contains("dungeon") || archetype == .isometricRpg {
            return runtimes["isometric_rpg"]!
        } else if lower.contains("space") || lower.contains("dogfight") || lower.contains("combat") || lower.contains("star") || archetype == .spaceCombat3d {
            return runtimes["space_combat"]!
        } else if lower.contains("3d") || lower.contains("three") || archetype == .game3d {
            return runtimes["threejs_3d"]!
        } else if lower.contains("synth") || lower.contains("chiptune") || archetype == .arcade2d {
            return runtimes["arcade_synth"]!
        } else {
            return runtimes["phaser_game"]!
        }
    }
}
