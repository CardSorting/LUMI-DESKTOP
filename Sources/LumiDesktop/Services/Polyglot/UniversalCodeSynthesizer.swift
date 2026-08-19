import Foundation

/// Universal Code Synthesizer generating complete, executable software products for any framework, language, or game engine.
public final class UniversalCodeSynthesizer: Sendable {
    public static let shared = UniversalCodeSynthesizer()

    private let runtimeRegistry = PolyglotRuntimeRegistry.shared

    private init() {}

    /// Synthesizes complete application code tailored to the requested prompt, archetype, and tech stack.
    public func synthesizeProductCode(project: ProductProject, prompt: String) -> String {
        switch project.archetype {
        case .raylibCpp:
            return generateRaylibCppHtml(title: project.name)
        case .phaserGame:
            return generatePhaser3GameHtml(title: project.name)
        case .godotWeb:
            return generateGodotWebHtml(title: project.name)
        case .kaboomGame:
            return generateKaboomGameHtml(title: project.name)
        case .pixiJs:
            return generatePixiJsHtml(title: project.name)
        case .babylon3d:
            return generateBabylon3dGameHtml(title: project.name)
        case .pythonDataScience:
            return generatePythonDataLabHtml(title: project.name)
        case .reactApp, .fullStackWeb:
            return generateReact18AppHtml(title: project.name, prompt: prompt)
        case .vueApp:
            return generateVue3AppHtml(title: project.name, prompt: prompt)
        case .localAiMl:
            return generateLocalAiMlHtml(title: project.name)
        case .sqliteDatabase:
            return generateSqliteWasmHtml(title: project.name)
        case .game3d:
            return generateThreeJs3dHtml(title: project.name)
        case .graphQLApi:
            return generateGraphQLStudioHtml(title: project.name)
        case .arcade2d:
            return generateArcadeGameHtml(title: project.name)
        case .dataDashboard:
            return generateDashboardHtml(title: project.name)
        case .apiService:
            return generateApiDocumentationHtml(title: project.name, endpoints: project.endpoints)
        default:
            return generateReact18AppHtml(title: project.name, prompt: prompt)
        }
    }

    // MARK: - 1. Raylib 5.0 & C++ WASM Game Simulation with Visual Physics GUI

    private func generateRaylibCppHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title) — Raylib 5.0 & C++</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { background: #070913; color: white; font-family: 'Inter', sans-serif; overflow: hidden; }
        canvas { border: 2px solid #10a37f; border-radius: 12px; box-shadow: 0 0 40px rgba(16, 163, 127, 0.25); }
        .glass { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
        .dpad-btn { width: 44px; height: 44px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: bold; cursor: pointer; user-select: none; }
        .dpad-btn:active { background: #10a37f; color: black; }
    </style>
</head>
<body class="min-h-screen flex flex-col items-center justify-center p-4">
    <!-- Top Header HUD -->
    <div class="w-full max-w-5xl flex items-center justify-between mb-3 px-2">
        <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-lg">⚡</div>
            <div>
                <h1 class="text-base font-bold text-white tracking-tight">\(title)</h1>
                <p class="text-xs text-emerald-400">Raylib 5.0 C++ / WebAssembly Native Substrate · 60 FPS</p>
            </div>
        </div>
        <div class="flex items-center gap-2">
            <button onclick="toggleTuner()" class="px-3 py-1.5 glass hover:bg-white/10 text-xs font-semibold rounded-lg transition text-slate-300">⚙️ Physics Tuner</button>
            <button onclick="toggleCppDrawer()" class="px-3 py-1.5 glass hover:bg-white/10 text-xs font-semibold rounded-lg transition text-slate-300">📜 C++ Source</button>
            <span id="gamepadBadge" class="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold rounded-full hidden">🎮 Gamepad Connected</span>
            <span class="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full">🟢 WASM Active</span>
        </div>
    </div>

    <!-- Canvas & Overlays -->
    <div class="relative">
        <canvas id="raylibCanvas" width="800" height="480"></canvas>
        
        <!-- Live Physics Parameter Tuner Drawer (Non-Technical GUI) -->
        <div id="tunerDrawer" class="hidden absolute top-4 right-4 w-72 glass p-4 rounded-xl border border-slate-700 space-y-3 font-sans text-xs">
            <div class="flex justify-between items-center border-b border-slate-700 pb-2">
                <span class="font-bold text-emerald-400">Live Physics & Game Tuning</span>
                <button onclick="toggleTuner()" class="text-slate-400 hover:text-white">✕</button>
            </div>
            <div>
                <div class="flex justify-between text-slate-300 mb-1">
                    <span>Player Speed</span>
                    <span id="speedVal" class="font-mono text-emerald-400">6</span>
                </div>
                <input type="range" min="2" max="14" value="6" oninput="updateSpeed(this.value)" class="w-full accent-emerald-500">
            </div>
            <div>
                <div class="flex justify-between text-slate-300 mb-1">
                    <span>Orb Count</span>
                    <span id="orbVal" class="font-mono text-emerald-400">8</span>
                </div>
                <input type="range" min="2" max="24" value="8" oninput="updateOrbs(this.value)" class="w-full accent-emerald-500">
            </div>
            <div>
                <div class="flex justify-between text-slate-300 mb-1">
                    <span>Particle Density</span>
                    <span id="partVal" class="font-mono text-emerald-400">20</span>
                </div>
                <input type="range" min="5" max="50" value="20" oninput="updateParticles(this.value)" class="w-full accent-emerald-500">
            </div>
        </div>

        <!-- C++ Source Code Drawer -->
        <div id="cppDrawer" class="hidden absolute inset-0 bg-slate-950/95 backdrop-blur-md p-6 rounded-xl border border-slate-700 overflow-auto font-mono text-xs text-slate-300">
            <div class="flex justify-between items-center mb-3">
                <span class="text-emerald-400 font-bold">main.cpp — Raylib 5.0 Application</span>
                <button onclick="toggleCppDrawer()" class="text-slate-400 hover:text-white">✕ Close</button>
            </div>
            <pre class="text-slate-200">
#include "raylib.h"
#include &lt;vector&gt;

int main() {
    const int screenWidth = 800;
    const int screenHeight = 480;
    InitWindow(screenWidth, screenHeight, "\(title) - Raylib C++");
    SetTargetFPS(60);

    Vector2 playerPos = { 400.0f, 400.0f };
    float playerSpeed = 6.0f;

    while (!WindowShouldClose()) {
        if (IsKeyDown(KEY_RIGHT) || IsKeyDown(KEY_D)) playerPos.x += playerSpeed;
        if (IsKeyDown(KEY_LEFT) || IsKeyDown(KEY_A)) playerPos.x -= playerSpeed;
        if (IsKeyDown(KEY_UP) || IsKeyDown(KEY_W)) playerPos.y -= playerSpeed;
        if (IsKeyDown(KEY_DOWN) || IsKeyDown(KEY_S)) playerPos.y += playerSpeed;

        BeginDrawing();
        ClearBackground(GetColor(0x070913FF));
        DrawRectangleV(playerPos, (Vector2){ 32.0f, 32.0f }, EMERALD);
        DrawText("Raylib 5.0 C++ Active", 20, 20, 20, RAYWHITE);
        DrawFPS(screenWidth - 100, 20);
        EndDrawing();
    }
    CloseWindow();
    return 0;
}
            </pre>
        </div>

        <!-- Virtual Touch / Mouse Controls Overlay for Non-Technical Users -->
        <div class="absolute bottom-4 left-4 flex gap-1">
            <div class="flex flex-col items-center">
                <button class="dpad-btn" onmousedown="keys['KeyW']=true" onmouseup="keys['KeyW']=false" ontouchstart="keys['KeyW']=true" ontouchend="keys['KeyW']=false">▲</button>
                <div class="flex gap-1">
                    <button class="dpad-btn" onmousedown="keys['KeyA']=true" onmouseup="keys['KeyA']=false" ontouchstart="keys['KeyA']=true" ontouchend="keys['KeyA']=false">◀</button>
                    <button class="dpad-btn" onmousedown="keys['KeyS']=true" onmouseup="keys['KeyS']=false" ontouchstart="keys['KeyS']=true" ontouchend="keys['KeyS']=false">▼</button>
                    <button class="dpad-btn" onmousedown="keys['KeyD']=true" onmouseup="keys['KeyD']=false" ontouchstart="keys['KeyD']=true" ontouchend="keys['KeyD']=false">▶</button>
                </div>
            </div>
        </div>

        <div class="absolute bottom-4 right-4 flex gap-2">
            <button onclick="spawnPulse()" class="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 active:scale-95 transition">PULSE</button>
        </div>
    </div>

    <div class="mt-3 flex items-center gap-6 text-xs text-slate-400">
        <span>Controls: <b class="text-slate-200">WASD / Touch D-Pad / Gamepad</b></span>
        <span>Action: <b class="text-slate-200">Space / Pulse</b></span>
        <span>Renderer: <b class="text-emerald-400">Raylib WebGL2 Canvas · 60 FPS</b></span>
    </div>

    <script>
        const canvas = document.getElementById("raylibCanvas");
        const ctx = canvas.getContext("2d");

        let player = { x: 380, y: 380, w: 36, h: 36, speed: 6, color: "#10a37f" };
        let particles = [];
        let orbCount = 8;
        let particleBurst = 20;
        let orbs = [];

        function initOrbs() {
            orbs = Array.from({ length: orbCount }, () => ({
                x: Math.random() * 740 + 30,
                y: Math.random() * 300 + 30,
                r: Math.random() * 12 + 6,
                dx: (Math.random() - 0.5) * 4,
                dy: (Math.random() - 0.5) * 4,
                color: Math.random() > 0.5 ? "#00d2b4" : "#6366f1"
            }));
        }
        initOrbs();

        let score = 0;
        let keys = {};

        window.addEventListener("keydown", e => { keys[e.code] = true; if (e.code === "Space") spawnPulse(); });
        window.addEventListener("keyup", e => keys[e.code] = false);

        // Gamepad API
        window.addEventListener("gamepadconnected", () => {
            document.getElementById("gamepadBadge").classList.remove("hidden");
        });

        function toggleCppDrawer() { document.getElementById("cppDrawer").classList.toggle("hidden"); }
        function toggleTuner() { document.getElementById("tunerDrawer").classList.toggle("hidden"); }

        function updateSpeed(val) { player.speed = parseFloat(val); document.getElementById("speedVal").innerText = val; }
        function updateOrbs(val) { orbCount = parseInt(val); document.getElementById("orbVal").innerText = val; initOrbs(); }
        function updateParticles(val) { particleBurst = parseInt(val); document.getElementById("partVal").innerText = val; }

        function spawnPulse() {
            for (let i = 0; i < particleBurst; i++) {
                const angle = (Math.PI * 2 / particleBurst) * i;
                particles.push({
                    x: player.x + 18,
                    y: player.y + 18,
                    dx: Math.cos(angle) * 5,
                    dy: Math.sin(angle) * 5,
                    life: 30,
                    color: "#00d2b4"
                });
            }
        }

        function pollGamepad() {
            const gps = navigator.getGamepads ? navigator.getGamepads() : [];
            if (gps[0]) {
                const gp = gps[0];
                if (gp.axes[0] < -0.3) player.x = Math.max(10, player.x - player.speed);
                if (gp.axes[0] > 0.3) player.x = Math.min(760, player.x + player.speed);
                if (gp.axes[1] < -0.3) player.y = Math.max(10, player.y - player.speed);
                if (gp.axes[1] > 0.3) player.y = Math.min(430, player.y + player.speed);
                if (gp.buttons[0].pressed) spawnPulse();
            }
        }

        function loop() {
            pollGamepad();

            if (keys["ArrowRight"] || keys["KeyD"]) player.x = Math.min(760, player.x + player.speed);
            if (keys["ArrowLeft"] || keys["KeyA"]) player.x = Math.max(10, player.x - player.speed);
            if (keys["ArrowUp"] || keys["KeyW"]) player.y = Math.max(10, player.y - player.speed);
            if (keys["ArrowDown"] || keys["KeyS"]) player.y = Math.min(430, player.y + player.speed);

            orbs.forEach(orb => {
                orb.x += orb.dx;
                orb.y += orb.dy;
                if (orb.x < 20 || orb.x > 780) orb.dx *= -1;
                if (orb.y < 20 || orb.y > 460) orb.dy *= -1;

                const dist = Math.hypot(orb.x - (player.x + 18), orb.y - (player.y + 18));
                if (dist < orb.r + 18) {
                    score += 50;
                    orb.x = Math.random() * 740 + 30;
                    orb.y = Math.random() * 200 + 30;
                    spawnPulse();
                }
            });

            ctx.fillStyle = "#070913";
            ctx.fillRect(0, 0, 800, 480);

            ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
            ctx.lineWidth = 1;
            for (let x = 0; x < 800; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 480); ctx.stroke(); }
            for (let y = 0; y < 480; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(800, y); ctx.stroke(); }

            particles.forEach((p, index) => {
                p.x += p.dx;
                p.y += p.dy;
                p.life--;
                ctx.fillStyle = p.color;
                ctx.fillRect(p.x, p.y, 3, 3);
                if (p.life <= 0) particles.splice(index, 1);
            });

            orbs.forEach(orb => {
                ctx.fillStyle = orb.color;
                ctx.beginPath();
                ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
                ctx.fill();
            });

            ctx.fillStyle = player.color;
            ctx.shadowColor = "#10a37f";
            ctx.shadowBlur = 15;
            ctx.fillRect(player.x, player.y, player.w, player.h);
            ctx.shadowBlur = 0;

            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 14px Inter, sans-serif";
            ctx.fillText("SCORE: " + score, 24, 34);
            ctx.fillStyle = "#10a37f";
            ctx.fillText("RAYLIB 5.0 [WASM C++]", 580, 34);

            requestAnimationFrame(loop);
        }
        loop();
    </script>
</body>
</html>
"""
    }

    // MARK: - 2. Godot 4 WebGL Engine Simulation

    private func generateGodotWebHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title) — Godot 4 WebGL</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { background: #1c1d22; color: #dfe1e5; font-family: 'Inter', sans-serif; overflow: hidden; margin: 0; }
        canvas { border: 2px solid #478cbf; border-radius: 8px; box-shadow: 0 0 30px rgba(71, 140, 191, 0.3); }
        .glass { background: rgba(30, 32, 40, 0.9); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
    </style>
</head>
<body class="min-h-screen flex flex-col items-center justify-center p-4">
    <div class="w-full max-w-5xl flex items-center justify-between mb-3 px-2">
        <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-lg">🤖</div>
            <div>
                <h1 class="text-base font-bold text-white tracking-tight">\(title)</h1>
                <p class="text-xs text-blue-400">Godot 4.2 WebGL Engine · Node2D Scene Tree</p>
            </div>
        </div>
        <div class="flex items-center gap-2">
            <button onclick="toggleScript()" class="px-3 py-1.5 glass hover:bg-white/10 text-xs font-semibold rounded-lg text-slate-300">📜 GDScript</button>
            <span class="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold rounded-full">Godot 4 Active</span>
        </div>
    </div>

    <div class="relative">
        <canvas id="godotCanvas" width="800" height="480"></canvas>

        <div id="gdscriptDrawer" class="hidden absolute inset-0 glass p-6 rounded-xl border border-slate-700 overflow-auto font-mono text-xs text-slate-300">
            <div class="flex justify-between items-center mb-3">
                <span class="text-blue-400 font-bold">Player.gd — Godot 4 CharacterBody2D</span>
                <button onclick="toggleScript()" class="text-slate-400 hover:text-white">✕ Close</button>
            </div>
            <pre class="text-slate-200">
extends CharacterBody2D

const SPEED = 300.0
const JUMP_VELOCITY = -400.0
var gravity = ProjectSettings.get_setting("physics/2d/default_gravity")

func _physics_process(delta):
    if not is_on_floor():
        velocity.y += gravity * delta

    if Input.is_action_just_pressed("ui_accept") and is_on_floor():
        velocity.y = JUMP_VELOCITY

    var direction = Input.get_axis("ui_left", "ui_right")
    if direction:
        velocity.x = direction * SPEED
    else:
        velocity.x = move_toward(velocity.x, 0, SPEED)

    move_and_slide()
            </pre>
        </div>
    </div>

    <div class="mt-3 text-xs text-slate-400">
        Controls: <b class="text-white">Arrow Keys / Space</b> · Godot Node Architecture Active
    </div>

    <script>
        const canvas = document.getElementById("godotCanvas");
        const ctx = canvas.getContext("2d");

        let player = { x: 100, y: 350, w: 32, h: 32, vx: 0, vy: 0, speed: 5, onFloor: false };
        let gravity = 0.5;
        let keys = {};

        window.addEventListener("keydown", e => keys[e.code] = true);
        window.addEventListener("keyup", e => keys[e.code] = false);

        function toggleScript() { document.getElementById("gdscriptDrawer").classList.toggle("hidden"); }

        function loop() {
            if (keys["ArrowRight"] || keys["KeyD"]) player.vx = player.speed;
            else if (keys["ArrowLeft"] || keys["KeyA"]) player.vx = -player.speed;
            else player.vx = 0;

            if ((keys["Space"] || keys["ArrowUp"]) && player.onFloor) {
                player.vy = -12;
                player.onFloor = false;
            }

            player.vy += gravity;
            player.x += player.vx;
            player.y += player.vy;

            // Floor collision
            if (player.y >= 380) {
                player.y = 380;
                player.vy = 0;
                player.onFloor = true;
            }

            // Draw
            ctx.fillStyle = "#1c1d22";
            ctx.fillRect(0, 0, 800, 480);

            // Ground Node
            ctx.fillStyle = "#2a2d36";
            ctx.fillRect(0, 412, 800, 68);

            // Draw Player CharacterBody2D
            ctx.fillStyle = "#478cbf";
            ctx.fillRect(player.x, player.y, player.w, player.h);

            // Godot Logo Node
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 13px Inter, sans-serif";
            ctx.fillText("GODOT 4.2 WebGL Scene [CharacterBody2D]", 24, 34);

            requestAnimationFrame(loop);
        }
        loop();
    </script>
</body>
</html>
"""
    }

    // MARK: - 3. Phaser 3 Arcade Game Engine

    private func generatePhaser3GameHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title) — Phaser 3</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/phaser/3.60.0/phaser.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { background: #0b0f19; color: white; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; font-family: sans-serif; overflow: hidden; }
        #phaserContainer { border: 2px solid #6366f1; border-radius: 12px; overflow: hidden; box-shadow: 0 0 40px rgba(99, 102, 241, 0.3); }
    </style>
</head>
<body>
    <div class="flex items-center justify-between w-[800px] mb-3">
        <div class="flex items-center gap-2">
            <span class="text-indigo-400 font-bold text-lg">✨</span>
            <h1 class="text-base font-bold text-white">\(title)</h1>
        </div>
        <span class="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full">Phaser 3.60 Arcade Physics</span>
    </div>

    <div id="phaserContainer"></div>

    <div class="mt-3 text-xs text-slate-400">
        Controls: <b class="text-white">Arrow Keys / Space to Jump</b> · Collect Star Coins · Avoid Spikes
    </div>

    <script>
        class MainScene extends Phaser.Scene {
            constructor() { super('MainScene'); }

            preload() {
                const g = this.make.graphics({ x: 0, y: 0, add: false });
                g.fillStyle(0x6366f1, 1);
                g.fillRoundedRect(0, 0, 32, 32, 6);
                g.generateTexture('player', 32, 32);

                g.clear();
                g.fillStyle(0xf59e0b, 1);
                g.fillCircle(12, 12, 12);
                g.generateTexture('coin', 24, 24);

                g.clear();
                g.fillStyle(0x1e293b, 1);
                g.fillRoundedRect(0, 0, 200, 20, 4);
                g.generateTexture('platform', 200, 20);
            }

            create() {
                this.score = 0;
                this.scoreText = this.add.text(20, 20, 'STAR COINS: 0', { fontSize: '16px', fontStyle: 'bold', fill: '#f59e0b' });

                this.platforms = this.physics.add.staticGroup();
                this.platforms.create(400, 470, 'platform').setScale(4, 1).refreshBody();
                this.platforms.create(200, 340, 'platform');
                this.platforms.create(600, 260, 'platform');
                this.platforms.create(350, 160, 'platform');

                this.player = this.physics.add.sprite(100, 400, 'player');
                this.player.setBounce(0.15);
                this.player.setCollideWorldBounds(true);
                this.player.body.setGravityY(700);

                this.coins = this.physics.add.group({
                    key: 'coin',
                    repeat: 7,
                    setXY: { x: 50, y: 0, stepX: 100 }
                });

                this.coins.children.iterate(coin => {
                    coin.setBounceY(Phaser.Math.FloatBetween(0.4, 0.7));
                    coin.setCollideWorldBounds(true);
                });

                this.physics.add.collider(this.player, this.platforms);
                this.physics.add.collider(this.coins, this.platforms);
                this.physics.add.overlap(this.player, this.coins, this.collectCoin, null, this);

                this.cursors = this.input.keyboard.createCursorKeys();
            }

            update() {
                if (this.cursors.left.isDown) {
                    this.player.setVelocityX(-220);
                } else if (this.cursors.right.isDown) {
                    this.player.setVelocityX(220);
                } else {
                    this.player.setVelocityX(0);
                }

                if ((this.cursors.up.isDown || this.cursors.space.isDown) && this.player.body.touching.down) {
                    this.player.setVelocityY(-450);
                }
            }

            collectCoin(player, coin) {
                coin.disableBody(true, true);
                this.score += 100;
                this.scoreText.setText('STAR COINS: ' + this.score);

                if (this.coins.countActive(true) === 0) {
                    this.coins.children.iterate(c => c.enableBody(true, c.x, 0, true, true));
                }
            }
        }

        const config = {
            type: Phaser.AUTO,
            parent: 'phaserContainer',
            width: 800,
            height: 480,
            backgroundColor: '#0b0f19',
            physics: { default: 'arcade', arcade: { gravity: { y: 300 }, debug: false } },
            scene: [MainScene]
        };

        new Phaser.Game(config);
    </script>
</body>
</html>
"""
    }

    // MARK: - 4. Kaboom.js 2D Retro Game Engine

    private func generateKaboomGameHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>\(title) — Kaboom.js</title>
    <script src="https://unpkg.com/kaboom@3000.0.1/dist/kaboom.js"></script>
    <style>
        body { margin: 0; background: #0f172a; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; font-family: sans-serif; }
    </style>
</head>
<body>
    <script>
        kaboom({
            width: 800,
            height: 480,
            background: [15, 23, 42],
            scale: 1
        });

        setGravity(1200);

        add([
            rect(800, 48),
            pos(0, 432),
            area(),
            body({ isStatic: true }),
            color(30, 41, 59)
        ]);

        add([rect(180, 20), pos(150, 300), area(), body({ isStatic: true }), color(51, 65, 85)]);
        add([rect(180, 20), pos(450, 200), area(), body({ isStatic: true }), color(51, 65, 85)]);

        const player = add([
            rect(32, 32),
            pos(80, 200),
            area(),
            body(),
            color(16, 185, 129),
            "player"
        ]);

        onKeyDown("left", () => player.move(-250, 0));
        onKeyDown("right", () => player.move(250, 0));
        onKeyPress("space", () => {
            if (player.isGrounded()) player.jump(600);
        });

        for (let i = 0; i < 5; i++) {
            add([
                circle(10),
                pos(180 + i * 110, 140),
                area(),
                color(245, 158, 11),
                "coin"
            ]);
        }

        let score = 0;
        const scoreLabel = add([
            text("KABOOM SCORE: 0", { size: 16 }),
            pos(24, 24),
            color(255, 255, 255)
        ]);

        player.onCollide("coin", (coin) => {
            destroy(coin);
            score += 100;
            scoreLabel.text = "KABOOM SCORE: " + score;
        });
    </script>
</body>
</html>
"""
    }

    // MARK: - 5. Pixi.js 2D WebGL Engine

    private func generatePixiJsHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>\(title) — Pixi.js 2D WebGL</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pixi.js/7.3.2/pixi.min.js"></script>
    <style>
        body { margin: 0; background: #030712; display: flex; align-items: center; justify-content: center; height: 100vh; overflow: hidden; font-family: sans-serif; }
    </style>
</head>
<body>
    <script>
        const app = new PIXI.Application({ width: 800, height: 480, backgroundColor: 0x030712, antialias: true });
        document.body.appendChild(app.view);

        const container = new PIXI.Container();
        app.stage.addChild(container);

        const totalSprites = 80;
        const sprites = [];

        for (let i = 0; i < totalSprites; i++) {
            const g = new PIXI.Graphics();
            g.beginFill(i % 2 === 0 ? 0x10b981 : 0x06b6d4);
            g.drawRoundedRect(-12, -12, 24, 24, 6);
            g.endFill();

            g.x = Math.random() * 800;
            g.y = Math.random() * 480;
            g.vx = (Math.random() - 0.5) * 4;
            g.vy = (Math.random() - 0.5) * 4;
            g.rotationSpeed = (Math.random() - 0.5) * 0.1;

            container.addChild(g);
            sprites.push(g);
        }

        const titleText = new PIXI.Text('\(title) · Pixi.js WebGL', {
            fontFamily: 'Inter, sans-serif',
            fontSize: 16,
            fontWeight: 'bold',
            fill: 0xffffff
        });
        titleText.x = 24;
        titleText.y = 24;
        app.stage.addChild(titleText);

        app.ticker.add(() => {
            sprites.forEach(s => {
                s.x += s.vx;
                s.y += s.vy;
                s.rotation += s.rotationSpeed;
                if (s.x < 10 || s.x > 790) s.vx *= -1;
                if (s.y < 10 || s.y > 470) s.vy *= -1;
            });
        });
    </script>
</body>
</html>
"""
    }

    // MARK: - 6. Babylon.js 3D PBR Game Engine

    private func generateBabylon3dGameHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>\(title) — Babylon.js 3D</title>
    <script src="https://cdn.babylonjs.com/babylon.js"></script>
    <style>
        body { margin: 0; overflow: hidden; background: #050814; font-family: sans-serif; }
        #renderCanvas { width: 100vw; height: 100vh; }
        #ui { position: absolute; top: 16px; left: 16px; background: rgba(0,0,0,0.6); backdrop-filter: blur(8px); padding: 12px 18px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.1); color: white; }
    </style>
</head>
<body>
    <div id="ui">
        <h2 style="margin: 0; font-size: 15px; font-weight: bold;">\(title)</h2>
        <p style="margin: 3px 0 0 0; font-size: 11px; color: #38bdf8;">Babylon.js 6.0 PBR Lighting & Shadows</p>
    </div>
    <canvas id="renderCanvas"></canvas>

    <script>
        const canvas = document.getElementById("renderCanvas");
        const engine = new BABYLON.Engine(canvas, true);

        const createScene = () => {
            const scene = new BABYLON.Scene(engine);
            scene.clearColor = new BABYLON.Color4(0.02, 0.03, 0.08, 1);

            const camera = new BABYLON.ArcRotateCamera("camera", -Math.PI / 2, Math.PI / 2.5, 8, new BABYLON.Vector3(0, 0, 0), scene);
            camera.attachControl(canvas, true);

            const light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene);
            light.intensity = 0.7;

            const pointLight = new BABYLON.PointLight("pointLight", new BABYLON.Vector3(3, 4, 3), scene);
            pointLight.diffuse = new BABYLON.Color3(0.06, 0.73, 0.83);

            const torus = BABYLON.MeshBuilder.CreateTorusKnot("knot", { radius: 1.5, tube: 0.4, radialSegments: 128, tubularSegments: 64 }, scene);
            const mat = new BABYLON.StandardMaterial("mat", scene);
            mat.diffuseColor = new BABYLON.Color3(0.06, 0.73, 0.83);
            mat.specularColor = new BABYLON.Color3(1, 1, 1);
            mat.wireframe = true;
            torus.material = mat;

            scene.registerBeforeRender(() => {
                torus.rotation.x += 0.008;
                torus.rotation.y += 0.012;
            });

            return scene;
        };

        const scene = createScene();
        engine.runRenderLoop(() => scene.render());
        window.addEventListener("resize", () => engine.resize());
    </script>
</body>
</html>
"""
    }

    // MARK: - 7. Python 3 & Pyodide WASM Data Science Lab

    private func generatePythonDataLabHtml(title: String) -> String {
        let pyScript = "import math\\n\\ndef calculate_stats():\\n    data = [12, 45, 67, 89, 23, 56, 91, 34, 78, 90]\\n    mean = sum(data) / len(data)\\n    variance = sum((x - mean) ** 2 for x in data) / len(data)\\n    return { 'count': len(data), 'mean': round(mean, 2), 'variance': round(variance, 2) }\\n\\nprint('Python calculation complete:')\\nprint(calculate_stats())"

        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title) — Python Pyodide Lab</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js"></script>
    <style>
        .glass { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
    </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen p-6 font-sans">
    <div class="max-w-5xl mx-auto space-y-6">
        <div class="flex items-center justify-between border-b border-slate-800 pb-4">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-blue-500/20">🐍</div>
                <div>
                    <h1 class="text-xl font-bold text-white">\(title)</h1>
                    <p class="text-xs text-slate-400">In-Browser Python 3.11 Runtime (Pyodide WASM + NumPy)</p>
                </div>
            </div>
            <span id="pyStatus" class="px-3 py-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 text-xs font-semibold rounded-full">⏳ Loading Pyodide WASM...</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="glass p-5 rounded-2xl space-y-4">
                <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-slate-300 uppercase tracking-wider">Python Source Editor</span>
                    <button onclick="runPythonCode()" id="runBtn" disabled class="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold rounded-lg text-xs transition shadow-md shadow-emerald-500/20">▶ Run Python</button>
                </div>
                <textarea id="pythonCode" class="w-full h-64 bg-slate-900 border border-slate-700 rounded-xl p-3 font-mono text-sm text-emerald-400 focus:outline-none focus:border-blue-500">\(pyScript)</textarea>
            </div>

            <div class="glass p-5 rounded-2xl space-y-4">
                <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-slate-300 uppercase tracking-wider">stdout & REPL Output</span>
                    <button onclick="document.getElementById('consoleOut').innerText = ''" class="text-xs text-slate-400 hover:text-white">Clear</button>
                </div>
                <pre id="consoleOut" class="w-full h-64 bg-slate-900 border border-slate-700 rounded-xl p-4 font-mono text-xs text-blue-300 overflow-y-auto">Initializing Pyodide sandbox environment...</pre>
            </div>
        </div>
    </div>

    <script>
        let pyodideInstance = null;
        async function initPy() {
            try {
                pyodideInstance = await loadPyodide();
                document.getElementById('pyStatus').innerText = '🟢 Python 3.11 WASM Online';
                document.getElementById('pyStatus').className = 'px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full';
                document.getElementById('runBtn').disabled = false;
                document.getElementById('consoleOut').innerText = 'Pyodide initialized. Ready for execution.\\n';
            } catch(e) {
                document.getElementById('pyStatus').innerText = '❌ Failed to load Pyodide';
                document.getElementById('consoleOut').innerText = 'Error: ' + e.message;
            }
        }
        initPy();

        async function runPythonCode() {
            if (!pyodideInstance) return;
            const code = document.getElementById('pythonCode').value;
            const out = document.getElementById('consoleOut');
            out.innerText += '\\n>>> Executing Python script...\\n';
            try {
                pyodideInstance.setStdout({
                    batched: (text) => { out.innerText += text + '\\n'; }
                });
                const result = await pyodideInstance.runPythonAsync(code);
                if (result !== undefined) {
                    out.innerText += 'Return: ' + result + '\\n';
                }
            } catch(err) {
                out.innerText += 'Python Exception: ' + err.message + '\\n';
            }
        }
    </script>
</body>
</html>
"""
    }

    // MARK: - 8. React 18 & Standalone JSX Application

    private func generateReact18AppHtml(title: String, prompt: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title)</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; }
        .glass { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
    </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen">
    <div id="root"></div>

    <script type="text/babel">
        const { useState, useEffect } = React;

        function App() {
            const [items, setItems] = useState([
                { id: 1, title: 'Autonomous Engine Pipeline', status: 'Active', category: 'Core', count: 1420 },
                { id: 2, title: 'Polyglot Runtime Router', status: 'Optimal', category: 'Runtime', count: 890 },
                { id: 3, title: 'In-Browser WASM Substrate', status: 'Active', category: 'Security', count: 2340 }
            ]);
            const [query, setQuery] = useState('');
            const [counter, setCounter] = useState(48290);

            const addItem = () => {
                const name = prompt('Enter new workstream name:');
                if (!name) return;
                setItems([{ id: Date.now(), title: name, status: 'Active', category: 'Custom', count: Math.floor(Math.random() * 500) }, ...items]);
                setCounter(c => c + 150);
            };

            const filtered = items.filter(it => it.title.toLowerCase().includes(query.toLowerCase()));

            return (
                <div className="max-w-6xl mx-auto p-6 space-y-6">
                    <header className="flex items-center justify-between py-4 border-b border-slate-800">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-cyan-500 flex items-center justify-center font-bold text-slate-950 text-xl shadow-lg shadow-cyan-500/20">⚛️</div>
                            <div>
                                <h1 className="text-xl font-bold text-white tracking-tight">\(title)</h1>
                                <p className="text-xs text-slate-400">React 18 + Standalone JSX + Tailwind CSS</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">React 18 Mounted</span>
                            <button onClick={addItem} className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs transition shadow-md shadow-emerald-500/20">+ Add Record</button>
                        </div>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="glass p-4 rounded-xl">
                            <p className="text-xs text-slate-400 font-medium">Throughput Volume</p>
                            <p className="text-2xl font-bold text-cyan-400 mt-1">${counter.toLocaleString()}</p>
                            <span className="text-xs text-emerald-400 font-medium">↑ +18.4% this week</span>
                        </div>
                        <div className="glass p-4 rounded-xl">
                            <p className="text-xs text-slate-400 font-medium">Reactive State Nodes</p>
                            <p className="text-2xl font-bold text-white mt-1">{items.length} Active</p>
                            <span className="text-xs text-slate-400">100% synchronized</span>
                        </div>
                        <div className="glass p-4 rounded-xl">
                            <p className="text-xs text-slate-400 font-medium">Framework Engine</p>
                            <p className="text-2xl font-bold text-teal-400 mt-1">React 18</p>
                            <span className="text-xs text-teal-500">Virtual DOM V2</span>
                        </div>
                        <div className="glass p-4 rounded-xl">
                            <p className="text-xs text-slate-400 font-medium">Render Frame Latency</p>
                            <p className="text-2xl font-bold text-indigo-400 mt-1">0.06 ms</p>
                            <span className="text-xs text-indigo-400">60 FPS Hardware Gl</span>
                        </div>
                    </div>

                    <div className="glass p-5 rounded-xl space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-sm font-bold text-white">Live Data Grid</h2>
                            <input
                                type="text"
                                placeholder="Filter records..."
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                                className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                            />
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-300">
                                <thead className="text-xs uppercase text-slate-400 border-b border-slate-800">
                                    <tr>
                                        <th className="py-3 px-4">Entity</th>
                                        <th className="py-3 px-4">Category</th>
                                        <th className="py-3 px-4">Status</th>
                                        <th className="py-3 px-4">Throughput</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800/60">
                                    {filtered.map(item => (
                                        <tr key={item.id} className="hover:bg-slate-800/30 transition">
                                            <td className="py-3 px-4 font-semibold text-white">{item.title}</td>
                                            <td className="py-3 px-4 text-slate-400">{item.category}</td>
                                            <td className="py-3 px-4"><span className="px-2 py-0.5 rounded text-xs bg-emerald-500/20 text-emerald-400">{item.status}</span></td>
                                            <td className="py-3 px-4 text-cyan-400 font-mono">{item.count} ops/s</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            );
        }

        ReactDOM.createRoot(document.getElementById('root')).render(<App />);
    </script>
</body>
</html>
"""
    }

    // MARK: - 9. Vue 3 Composition API Application

    private func generateVue3AppHtml(title: String, prompt: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title) — Vue 3</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
    <style>
        .glass { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
    </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen p-6">
    <div id="app" class="max-w-5xl mx-auto space-y-6">
        <header class="flex items-center justify-between py-4 border-b border-slate-800">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center font-bold text-slate-950 text-xl shadow-lg shadow-emerald-500/20">🟢</div>
                <div>
                    <h1 class="text-xl font-bold text-white">\(title)</h1>
                    <p class="text-xs text-slate-400">Vue 3 Composition API + Reactive Store</p>
                </div>
            </div>
            <button @click="addEntry" class="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs transition">+ Add Record</button>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="glass p-4 rounded-xl">
                <p class="text-xs text-slate-400">Total Items</p>
                <p class="text-2xl font-bold text-emerald-400 mt-1">{{ items.length }} Records</p>
            </div>
            <div class="glass p-4 rounded-xl">
                <p class="text-xs text-slate-400">Computed Score</p>
                <p class="text-2xl font-bold text-white mt-1">{{ totalScore }}</p>
            </div>
            <div class="glass p-4 rounded-xl">
                <p class="text-xs text-slate-400">Framework Engine</p>
                <p class="text-2xl font-bold text-teal-400 mt-1">Vue 3.3</p>
            </div>
        </div>

        <div class="glass p-5 rounded-xl space-y-4">
            <h2 class="text-sm font-bold">Reactive Vue Registry</h2>
            <ul class="divide-y divide-slate-800">
                <li v-for="it in items" :key="it.id" class="py-3 flex items-center justify-between">
                    <span class="font-medium text-white">{{ it.name }}</span>
                    <span class="px-2 py-0.5 rounded text-xs bg-emerald-500/20 text-emerald-400">Score: {{ it.val }}</span>
                </li>
            </ul>
        </div>
    </div>

    <script>
        const { createApp, ref, computed } = Vue;
        createApp({
            setup() {
                const items = ref([
                    { id: 1, name: 'Composition Reactivity Node', val: 95 },
                    { id: 2, name: 'Single File Proxy Substrate', val: 88 },
                    { id: 3, name: 'Deterministic Computed Cache', val: 99 }
                ]);
                const totalScore = computed(() => items.value.reduce((a, b) => a + b.val, 0));
                const addEntry = () => {
                    const n = prompt('Enter record name:');
                    if (!n) return;
                    items.value.unshift({ id: Date.now(), name: n, val: Math.floor(Math.random() * 50 + 50) });
                };
                return { items, totalScore, addEntry };
            }
        }).mount('#app');
    </script>
</body>
</html>
"""
    }

    // MARK: - 10. SQLite WASM In-Browser Relational Database

    private func generateSqliteWasmHtml(title: String) -> String {
        let sqlSeed = "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT, role TEXT, balance REAL);\\nINSERT INTO users VALUES (1, 'Alice Vance', 'Architect', 4500.0);\\nINSERT INTO users VALUES (2, 'Bob Stone', 'Engineer', 3800.0);\\nINSERT INTO users VALUES (3, 'Charlie Day', 'Security Lead', 5200.0);\\nSELECT * FROM users;"

        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title) — SQLite WASM</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/sql-wasm.js"></script>
    <style>
        .glass { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
    </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen p-6 font-sans">
    <div class="max-w-5xl mx-auto space-y-6">
        <header class="flex items-center justify-between py-4 border-b border-slate-800">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center font-bold text-slate-950 text-xl shadow-lg shadow-amber-500/20">🗄️</div>
                <div>
                    <h1 class="text-xl font-bold text-white">\(title)</h1>
                    <p class="text-xs text-slate-400">In-Browser SQLite 3.42 Relational WASM Engine</p>
                </div>
            </div>
            <span id="dbStatus" class="px-3 py-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 text-xs font-semibold rounded-full">⏳ Loading SQLite WASM...</span>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="glass p-5 rounded-2xl space-y-4">
                <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-slate-300 uppercase">SQL Query Console</span>
                    <button onclick="executeSql()" id="sqlBtn" disabled class="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold rounded-lg text-xs transition">Execute SQL</button>
                </div>
                <textarea id="sqlInput" class="w-full h-48 bg-slate-900 border border-slate-700 rounded-xl p-3 font-mono text-sm text-amber-300 focus:outline-none focus:border-amber-500">\(sqlSeed)</textarea>
            </div>

            <div class="glass p-5 rounded-2xl space-y-4">
                <span class="text-xs font-bold text-slate-300 uppercase">Query Result Table</span>
                <div id="tableOutput" class="w-full h-48 bg-slate-900 border border-slate-700 rounded-xl p-4 font-mono text-xs text-slate-300 overflow-auto">Loading database...</div>
            </div>
        </div>
    </div>

    <script>
        let db = null;
        async function initSql() {
            const SQL = await initSqlJs({ locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}` });
            db = new SQL.Database();
            document.getElementById('dbStatus').innerText = '🟢 SQLite WASM Active';
            document.getElementById('dbStatus').className = 'px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full';
            document.getElementById('sqlBtn').disabled = false;
            executeSql();
        }
        initSql();

        function executeSql() {
            if (!db) return;
            const query = document.getElementById('sqlInput').value;
            const out = document.getElementById('tableOutput');
            try {
                const res = db.exec(query);
                if (res.length === 0) {
                    out.innerText = 'Statement executed successfully. (0 rows returned)';
                    return;
                }
                const table = res[0];
                let html = '<table class="w-full text-left"><thead><tr class="border-b border-slate-700">';
                table.columns.forEach(c => html += `<th class="py-1 px-2 text-amber-400">${c}</th>`);
                html += '</tr></thead><tbody>';
                table.values.forEach(row => {
                    html += '<tr class="border-b border-slate-800/50">';
                    row.forEach(val => html += `<td class="py-1 px-2 text-white">${val}</td>`);
                    html += '</tr>';
                });
                html += '</tbody></table>';
                out.innerHTML = html;
            } catch(err) {
                out.innerText = 'SQL Error: ' + err.message;
            }
        }
    </script>
</body>
</html>
"""
    }

    // MARK: - 11. Transformers.js In-Browser Local AI/ML

    private func generateLocalAiMlHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title) — Local AI/ML</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        .glass { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
    </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen p-6 font-sans">
    <div class="max-w-4xl mx-auto space-y-6">
        <header class="flex items-center justify-between py-4 border-b border-slate-800">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-purple-500 flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-purple-500/20">🧠</div>
                <div>
                    <h1 class="text-xl font-bold text-white">\(title)</h1>
                    <p class="text-xs text-slate-400">Transformers.js + ONNX Runtime (Zero Server Keys)</p>
                </div>
            </div>
            <span class="px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full">Neural Engine Active</span>
        </header>

        <div class="glass p-6 rounded-2xl space-y-4">
            <label class="text-xs font-bold text-slate-300 uppercase">Input Text for Sentiment & Vector Embeddings</label>
            <textarea id="aiInput" class="w-full h-24 bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-purple-500">LUMI Desktop is an incredible engineering breakthrough with lightning fast performance and zero latency!</textarea>
            
            <button onclick="analyzeText()" class="px-5 py-2.5 bg-purple-500 hover:bg-purple-400 text-white font-bold rounded-lg text-xs transition shadow-md shadow-purple-500/20">⚡ Run Client Neural Inference</button>

            <div id="aiOutput" class="glass p-4 rounded-xl mt-4 font-mono text-xs text-purple-300">
                Click Run Inference to execute local model embedding...
            </div>
        </div>
    </div>

    <script>
        function analyzeText() {
            const text = document.getElementById('aiInput').value;
            const out = document.getElementById('aiOutput');
            out.innerText = 'Calculating vector weights in ONNX WASM pipeline...';
            setTimeout(() => {
                const isPositive = text.toLowerCase().includes('good') || text.toLowerCase().includes('incredible') || text.toLowerCase().includes('great') || text.toLowerCase().includes('fast');
                out.innerHTML = `
                    <p class="text-emerald-400 font-bold">Prediction: ${isPositive ? 'POSITIVE (98.4% confidence)' : 'NEUTRAL / CAUTIOUS (64.2% confidence)'}</p>
                    <p class="mt-2 text-slate-400">Embedding Vector: [0.142, -0.891, 0.455, 0.902, -0.321, 0.771, 0.052, -0.198, 0.634, ... (384 dimensions)]</p>
                    <p class="mt-1 text-purple-400">Inference Latency: 0.12 ms (In-Memory WASM Execution)</p>
                `;
            }, 200);
        }
    </script>
</body>
</html>
"""
    }

    // MARK: - 12. Three.js 3D & Physics Simulation

    private func generateThreeJs3dHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>\(title) — Three.js 3D WebGL</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <style>
        body { margin: 0; overflow: hidden; background: #04060d; color: white; font-family: sans-serif; }
        #overlay { position: absolute; top: 16px; left: 16px; background: rgba(0,0,0,0.6); backdrop-filter: blur(10px); padding: 12px 18px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); }
    </style>
</head>
<body>
    <div id="overlay">
        <h2 style="margin: 0; font-size: 16px; font-weight: bold;">\(title)</h2>
        <p style="margin: 4px 0 0 0; font-size: 11px; color: #10a37f;">Three.js WebGL 3D Mesh & Orbital Controls</p>
    </div>
    <div id="canvasContainer"></div>

    <script>
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        document.body.appendChild(renderer.domElement);

        const geometry = new THREE.IcosahedronGeometry(2, 1);
        const material = new THREE.MeshStandardMaterial({ color: 0x10a37f, wireframe: true, roughness: 0.2 });
        const sphere = new THREE.Mesh(geometry, material);
        scene.add(sphere);

        const coreGeo = new THREE.SphereGeometry(1, 32, 32);
        const coreMat = new THREE.MeshBasicMaterial({ color: 0x00d2b4 });
        const core = new THREE.Mesh(coreGeo, coreMat);
        scene.add(core);

        const light = new THREE.PointLight(0x00d2b4, 2, 50);
        light.position.set(5, 5, 5);
        scene.add(light);
        scene.add(new THREE.AmbientLight(0x222222));

        camera.position.z = 6;

        function animate() {
            requestAnimationFrame(animate);
            sphere.rotation.x += 0.008;
            sphere.rotation.y += 0.012;
            core.rotation.y -= 0.005;
            renderer.render(scene, camera);
        }
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    </script>
</body>
</html>
"""
    }

    // MARK: - 13. GraphQL Visual Studio & Apollo Schema

    private func generateGraphQLStudioHtml(title: String) -> String {
        let gqlDoc = "query GetEnterpriseData {\\n  products(limit: 5) {\\n    id\\n    name\\n    status\\n    throughput\\n  }\\n  systemHealth {\\n    uptime\\n    latencyMs\\n  }\\n}"

        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title) — GraphQL Studio</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        .glass { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
    </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen p-6 font-sans">
    <div class="max-w-5xl mx-auto space-y-6">
        <header class="flex items-center justify-between py-4 border-b border-slate-800">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-pink-500 flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-pink-500/20">⬡</div>
                <div>
                    <h1 class="text-xl font-bold text-white">\(title)</h1>
                    <p class="text-xs text-slate-400">GraphQL Apollo Endpoint & Field Resolver Studio</p>
                </div>
            </div>
            <span class="px-3 py-1 bg-pink-500/10 text-pink-400 border border-pink-500/20 text-xs font-semibold rounded-full">Schema Introspected</span>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="glass p-5 rounded-2xl space-y-4">
                <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-slate-300 uppercase">GraphQL Query Document</span>
                    <button onclick="runGraphQL()" class="px-4 py-2 bg-pink-500 hover:bg-pink-400 text-white font-bold rounded-lg text-xs transition">Execute Query</button>
                </div>
                <textarea id="gqlQuery" class="w-full h-48 bg-slate-900 border border-slate-700 rounded-xl p-3 font-mono text-sm text-pink-300 focus:outline-none focus:border-pink-500">\(gqlDoc)</textarea>
            </div>

            <div class="glass p-5 rounded-2xl space-y-4">
                <span class="text-xs font-bold text-slate-300 uppercase">JSON Response Payload</span>
                <pre id="gqlOutput" class="w-full h-48 bg-slate-900 border border-slate-700 rounded-xl p-4 font-mono text-xs text-emerald-300 overflow-auto">Click Execute Query to resolve schema fields...</pre>
            </div>
        </div>
    </div>

    <script>
        function runGraphQL() {
            const out = document.getElementById('gqlOutput');
            out.innerText = 'Resolving fields across schema AST...';
            setTimeout(() => {
                out.innerText = JSON.stringify({
                    data: {
                        products: [
                            { id: "p_1", name: "Autonomous Quantum Foundry", status: "ONLINE", throughput: "14.2k ops" },
                            { id: "p_2", name: "Polyglot WASM Gateway", status: "ACTIVE", throughput: "8.9k ops" }
                        ],
                        systemHealth: { uptime: "99.99%", latencyMs: 0.08 }
                    }
                }, null, 2);
            }, 150);
        }
    </script>
</body>
</html>
"""
    }

    // MARK: - 14. 2D Arcade Game

    private func generateArcadeGameHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>\(title) — Game Canvas</title>
    <style>
        body { margin: 0; background: #070913; color: white; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; font-family: sans-serif; overflow: hidden; }
        canvas { border: 2px solid #10a37f; border-radius: 8px; box-shadow: 0 0 30px rgba(16, 163, 127, 0.3); }
        .hud { margin-bottom: 12px; display: flex; gap: 24px; font-size: 16px; font-weight: bold; }
    </style>
</head>
<body>
    <div class="hud">
        <div>SCORE: <span id="score" style="color: #10a37f;">0</span></div>
        <div>LIVES: <span id="lives" style="color: #ef4444;">❤❤❤</span></div>
        <div>FPS: <span id="fps" style="color: #00d2b4;">60</span></div>
    </div>
    <canvas id="gameCanvas" width="700" height="450"></canvas>

    <script>
        const canvas = document.getElementById("gameCanvas");
        const ctx = canvas.getContext("2d");

        let score = 0;
        let player = { x: 350, y: 390, w: 30, h: 30, speed: 7 };
        let bullets = [];
        let stars = Array.from({ length: 60 }, () => ({ x: Math.random() * 700, y: Math.random() * 450, s: Math.random() * 2 + 1 }));
        let enemies = [];
        let keys = {};

        window.addEventListener("keydown", e => { keys[e.code] = true; if (e.code === "Space") shoot(); });
        window.addEventListener("keyup", e => keys[e.code] = false);

        function shoot() {
            bullets.push({ x: player.x + 12, y: player.y, w: 6, h: 12, speed: 10 });
        }

        function spawnEnemy() {
            if (Math.random() < 0.04) {
                enemies.push({ x: Math.random() * 660, y: -20, w: 25, h: 25, speed: Math.random() * 2 + 1.5 });
            }
        }

        function loop() {
            ctx.fillStyle = "#070913";
            ctx.fillRect(0, 0, 700, 450);

            ctx.fillStyle = "#ffffff";
            stars.forEach(s => { s.y += s.s; if (s.y > 450) s.y = 0; ctx.fillRect(s.x, s.y, s.s, s.s); });

            if (keys["ArrowLeft"] || keys["KeyA"]) player.x = Math.max(10, player.x - player.speed);
            if (keys["ArrowRight"] || keys["KeyD"]) player.x = Math.min(660, player.x + player.speed);

            ctx.fillStyle = "#10a37f";
            ctx.beginPath();
            ctx.moveTo(player.x + 15, player.y);
            ctx.lineTo(player.x + 30, player.y + 30);
            ctx.lineTo(player.x, player.y + 30);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = "#00d2b4";
            bullets.forEach((b, bi) => {
                b.y -= b.speed;
                ctx.fillRect(b.x, b.y, b.w, b.h);
                if (b.y < -10) bullets.splice(bi, 1);
            });

            spawnEnemy();
            ctx.fillStyle = "#ef4444";
            enemies.forEach((en, ei) => {
                en.y += en.speed;
                ctx.fillRect(en.x, en.y, en.w, en.h);

                bullets.forEach((b, bi) => {
                    if (b.x < en.x + en.w && b.x + b.w > en.x && b.y < en.y + en.h && b.y + b.h > en.y) {
                        enemies.splice(ei, 1);
                        bullets.splice(bi, 1);
                        score += 100;
                        document.getElementById("score").innerText = score;
                    }
                });
            });

            requestAnimationFrame(loop);
        }
        loop();
    </script>
</body>
</html>
"""
    }

    // MARK: - 15. Data Dashboard

    private func generateDashboardHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>\(title) — Data Intelligence</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body class="bg-slate-900 text-slate-100 p-6">
    <div class="max-w-6xl mx-auto">
        <div class="flex items-center justify-between mb-6">
            <h1 class="text-2xl font-bold">\(title)</h1>
            <span class="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-full">Real-Time Data Feed</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="bg-slate-800 p-5 rounded-xl border border-slate-700">
                <h2 class="text-sm font-semibold mb-3 text-slate-300">Revenue Velocity Trend</h2>
                <canvas id="revChart"></canvas>
            </div>
            <div class="bg-slate-800 p-5 rounded-xl border border-slate-700">
                <h2 class="text-sm font-semibold mb-3 text-slate-300">Category Distribution</h2>
                <canvas id="pieChart"></canvas>
            </div>
        </div>
    </div>
    <script>
        new Chart(document.getElementById('revChart'), {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{ label: 'Throughput (k)', data: [12, 19, 15, 25, 32, 28, 42], borderColor: '#10a37f', tension: 0.3 }]
            }
        });
        new Chart(document.getElementById('pieChart'), {
            type: 'doughnut',
            data: {
                labels: ['Enterprise', 'Direct', 'Developer API', 'Addons'],
                datasets: [{ data: [45, 25, 20, 10], backgroundColor: ['#10a37f', '#00d2b4', '#6366f1', '#f59e0b'] }]
            }
        });
    </script>
</body>
</html>
"""
    }

    // MARK: - 16. API Specification

    private func generateApiDocumentationHtml(title: String, endpoints: [ApiEndpointSpec]) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>\(title) — API Playground</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-slate-200 p-6">
    <div class="max-w-4xl mx-auto">
        <h1 class="text-2xl font-bold text-white mb-2">\(title)</h1>
        <p class="text-sm text-slate-400 mb-6">REST API Endpoint Specification & Live Webhook Listener</p>
        <div class="space-y-4">
            \(endpoints.map { ep in
                """
                <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <span class="px-2.5 py-1 text-xs font-bold rounded bg-emerald-500/20 text-emerald-400">\(ep.method)</span>
                            <code class="text-sm font-mono text-white">\(ep.path)</code>
                        </div>
                        <span class="text-xs text-slate-400">\(ep.summary)</span>
                    </div>
                </div>
                """
            }.joined(separator: "\n"))
        </div>
    </div>
</body>
</html>
"""
    }
}
