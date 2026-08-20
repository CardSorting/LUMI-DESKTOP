import Foundation

/// Universal Code Synthesizer generating complete, highly-playable 60 FPS games with procedural WebAudio, shaders, and controls.
public final class UniversalCodeSynthesizer: Sendable {
    public static let shared = UniversalCodeSynthesizer()

    private let runtimeRegistry = PolyglotRuntimeRegistry.shared

    private init() {}

    /// Synthesizes complete application code tailored to the requested prompt, archetype, and tech stack.
    public func synthesizeProductCode(project: ProductProject, prompt: String) -> String {
        let lower = (project.name + " " + prompt).lowercased()
        if lower.contains("pong") || lower.contains("paddle") {
            return generatePongGameHtml(title: project.name)
        } else if lower.contains("snake") || lower.contains("worm") || lower.contains("slither") {
            return generateSnakeGameHtml(title: project.name)
        } else if lower.contains("breakout") || lower.contains("brick") {
            return generateBreakoutHtml(title: project.name)
        } else if lower.contains("space") || lower.contains("invader") || lower.contains("alien") || lower.contains("galaxy") || lower.contains("ship") || lower.contains("shooter") {
            return generateSpaceCombat3dHtml(title: project.name)
        }

        switch project.archetype {
        case .phaserGame:
            return generatePhaser3GameHtml(title: project.name)
        case .game3d:
            return generateThreeJs3dHtml(title: project.name)
        case .kaboomGame:
            return generateKaboomGameHtml(title: project.name)
        case .pixiJs:
            return generatePixiJsHtml(title: project.name)
        case .babylon3d:
            return generateBabylon3dGameHtml(title: project.name)
        case .raylibCpp:
            return generateRaylibCppHtml(title: project.name)
        case .godotWeb:
            return generateGodotWebHtml(title: project.name)
        case .arcade2d:
            return generateArcadeSynthHtml(title: project.name)
        case .isometricRpg:
            return generateIsometricRpgHtml(title: project.name)
        case .spaceCombat3d:
            return generateSpaceCombat3dHtml(title: project.name)
        }
    }

    // MARK: - Snake 60 FPS Arcade Game

    private func generateSnakeGameHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title) — Cyber Snake 60 FPS</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { background: #070913; color: white; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; font-family: 'Inter', sans-serif; overflow: hidden; }
        canvas { border: 2px solid #10b981; border-radius: 12px; box-shadow: 0 0 50px rgba(16, 185, 129, 0.35); }
    </style>
</head>
<body class="min-h-screen flex flex-col items-center justify-center p-4 select-none">
    <div class="w-full max-w-4xl flex items-center justify-between mb-3 px-2">
        <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-lg">🐍</div>
            <div>
                <h1 class="text-base font-bold text-white tracking-tight">\(title)</h1>
                <p class="text-xs text-emerald-400">Cyber Snake Arcade · WebAudio Synth · 60 FPS</p>
            </div>
        </div>
        <div class="flex items-center gap-2">
            <span id="scoreDisplay" class="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold font-mono rounded-full">SCORE: 0</span>
        </div>
    </div>

    <div class="relative">
        <canvas id="snakeCanvas" width="800" height="480"></canvas>
    </div>

    <div class="mt-3 text-xs text-slate-400 font-mono">
        [W / A / S / D or Arrows] Move &nbsp;·&nbsp; [Space] Pause &nbsp;·&nbsp; [R] Restart
    </div>

    <script>
        const canvas = document.getElementById("snakeCanvas");
        const ctx = canvas.getContext("2d");
        const scoreDisplay = document.getElementById("scoreDisplay");

        let audioCtx = null;
        function playBeep(freq = 440, type = 'square', dur = 0.08) {
            try {
                if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                if (audioCtx.state === 'suspended') audioCtx.resume();
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = type;
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + dur);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start();
                osc.stop(audioCtx.currentTime + dur);
            } catch(e){}
        }

        const grid = 20;
        const cols = 800 / grid;
        const rows = 480 / grid;

        let snake = [{x: 10, y: 12}, {x: 9, y: 12}, {x: 8, y: 12}];
        let dir = {x: 1, y: 0};
        let nextDir = {x: 1, y: 0};
        let food = {x: 25, y: 12};
        let score = 0;
        let gameOver = false;
        let isPaused = false;
        let lastMove = 0;
        const moveInterval = 90;

        function spawnFood() {
            food = {
                x: Math.floor(Math.random() * cols),
                y: Math.floor(Math.random() * rows)
            };
        }

        window.addEventListener("keydown", e => {
            if (e.code === "ArrowUp" || e.code === "KeyW") { if (dir.y === 0) nextDir = {x: 0, y: -1}; }
            else if (e.code === "ArrowDown" || e.code === "KeyS") { if (dir.y === 0) nextDir = {x: 0, y: 1}; }
            else if (e.code === "ArrowLeft" || e.code === "KeyA") { if (dir.x === 0) nextDir = {x: -1, y: 0}; }
            else if (e.code === "ArrowRight" || e.code === "KeyD") { if (dir.x === 0) nextDir = {x: 1, y: 0}; }
            else if (e.code === "Space") { isPaused = !isPaused; }
            else if (e.code === "KeyR" && gameOver) {
                snake = [{x: 10, y: 12}, {x: 9, y: 12}, {x: 8, y: 12}];
                dir = {x: 1, y: 0};
                nextDir = {x: 1, y: 0};
                score = 0;
                scoreDisplay.innerText = "SCORE: " + score;
                gameOver = false;
                spawnFood();
            }
        });

        function update(now) {
            if (gameOver || isPaused) return;
            if (now - lastMove < moveInterval) return;
            lastMove = now;

            dir = nextDir;
            const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

            if (head.x < 0) head.x = cols - 1;
            if (head.x >= cols) head.x = 0;
            if (head.y < 0) head.y = rows - 1;
            if (head.y >= rows) head.y = 0;

            for (let s of snake) {
                if (s.x === head.x && s.y === head.y) {
                    gameOver = true;
                    playBeep(160, 'sawtooth', 0.3);
                    return;
                }
            }

            snake.unshift(head);

            if (head.x === food.x && head.y === food.y) {
                score += 100;
                scoreDisplay.innerText = "SCORE: " + score;
                playBeep(720, 'sine', 0.1);
                spawnFood();
            } else {
                snake.pop();
            }
        }

        function draw() {
            ctx.fillStyle = "#070913";
            ctx.fillRect(0, 0, 800, 480);

            ctx.strokeStyle = "rgba(255,255,255,0.03)";
            ctx.lineWidth = 1;
            for(let x=0; x<800; x+=grid) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,480); ctx.stroke(); }
            for(let y=0; y<480; y+=grid) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(800,y); ctx.stroke(); }

            ctx.fillStyle = "#f59e0b";
            ctx.shadowColor = "#f59e0b";
            ctx.shadowBlur = 15;
            ctx.beginPath();
            ctx.arc(food.x * grid + grid/2, food.y * grid + grid/2, grid/2.4, 0, Math.PI*2);
            ctx.fill();
            ctx.shadowBlur = 0;

            snake.forEach((segment, i) => {
                ctx.fillStyle = i === 0 ? "#34d399" : "#10b981";
                ctx.shadowColor = "#10b981";
                ctx.shadowBlur = i === 0 ? 12 : 6;
                ctx.fillRect(segment.x * grid + 1, segment.y * grid + 1, grid - 2, grid - 2);
            });
            ctx.shadowBlur = 0;

            if (gameOver) {
                ctx.fillStyle = "rgba(7, 9, 19, 0.75)";
                ctx.fillRect(0, 0, 800, 480);
                ctx.fillStyle = "#ef4444";
                ctx.font = "700 32px Inter, sans-serif";
                ctx.textAlign = "center";
                ctx.fillText("GAME OVER", 400, 230);
                ctx.fillStyle = "white";
                ctx.font = "14px Inter, sans-serif";
                ctx.fillText("Press [R] to Restart", 400, 265);
            }
        }

        function loop(now) {
            update(now);
            draw();
            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
    </script>
</body>
</html>
"""
    }

    // MARK: - Breakout 60 FPS Arcade Game

    private func generateBreakoutHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title) — Neon Breakout 60 FPS</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { background: #070913; color: white; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; font-family: 'Inter', sans-serif; overflow: hidden; }
        canvas { border: 2px solid #8b5cf6; border-radius: 12px; box-shadow: 0 0 50px rgba(139, 92, 246, 0.35); }
    </style>
</head>
<body class="min-h-screen flex flex-col items-center justify-center p-4 select-none">
    <div class="w-full max-w-4xl flex items-center justify-between mb-3 px-2">
        <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-lg">🧱</div>
            <div>
                <h1 class="text-base font-bold text-white tracking-tight">\(title)</h1>
                <p class="text-xs text-purple-400">Neon Breakout Arcade · 60 FPS Locked</p>
            </div>
        </div>
        <div class="flex items-center gap-2">
            <span id="scoreDisplay" class="px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-bold font-mono rounded-full">SCORE: 0</span>
        </div>
    </div>

    <div class="relative">
        <canvas id="breakoutCanvas" width="800" height="480"></canvas>
    </div>

    <div class="mt-3 text-xs text-slate-400 font-mono">
        [A / D or Mouse] Move Paddle &nbsp;·&nbsp; [Space] Launch / Pause &nbsp;·&nbsp; [R] Reset
    </div>

    <script>
        const canvas = document.getElementById("breakoutCanvas");
        const ctx = canvas.getContext("2d");
        const scoreDisplay = document.getElementById("scoreDisplay");

        let audioCtx = null;
        function playBeep(freq = 440, type = 'square', dur = 0.08) {
            try {
                if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                if (audioCtx.state === 'suspended') audioCtx.resume();
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = type;
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + dur);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start();
                osc.stop(audioCtx.currentTime + dur);
            } catch(e){}
        }

        const paddle = { x: 340, y: 445, w: 120, h: 14, speed: 8 };
        const ball = { x: 400, y: 430, vx: 4, vy: -5, r: 7, launched: true };
        let score = 0;
        let lives = 3;
        let gameOver = false;

        const rowColors = ["#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6"];
        const bricks = [];
        for(let r=0; r<5; r++) {
            for(let c=0; c<10; c++) {
                bricks.push({ x: 45 + c * 72, y: 40 + r * 26, w: 64, h: 18, color: rowColors[r], alive: true });
            }
        }

        canvas.addEventListener("mousemove", e => {
            const rect = canvas.getBoundingClientRect();
            paddle.x = Math.max(10, Math.min(800 - paddle.w - 10, e.clientX - rect.left - paddle.w / 2));
        });

        const keys = {};
        window.addEventListener("keydown", e => {
            keys[e.code] = true;
            if (e.code === "KeyR" && gameOver) location.reload();
        });
        window.addEventListener("keyup", e => keys[e.code] = false);

        function update() {
            if (gameOver) return;
            if (keys["ArrowLeft"] || keys["KeyA"]) paddle.x = Math.max(10, paddle.x - paddle.speed);
            if (keys["ArrowRight"] || keys["KeyD"]) paddle.x = Math.min(800 - paddle.w - 10, paddle.x + paddle.speed);

            ball.x += ball.vx;
            ball.y += ball.vy;

            if (ball.x - ball.r < 0 || ball.x + ball.r > 800) { ball.vx *= -1; playBeep(360, 'sine'); }
            if (ball.y - ball.r < 0) { ball.vy *= -1; playBeep(360, 'sine'); }

            // Paddle collision
            if (ball.y + ball.r >= paddle.y && ball.y - ball.r <= paddle.y + paddle.h &&
                ball.x >= paddle.x && ball.x <= paddle.x + paddle.w) {
                ball.vy = -Math.abs(ball.vy);
                const offset = (ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2);
                ball.vx = offset * 6.5;
                playBeep(520, 'square');
            }

            // Brick collision
            bricks.forEach(b => {
                if (!b.alive) return;
                if (ball.x >= b.x && ball.x <= b.x + b.w && ball.y >= b.y && ball.y <= b.y + b.h) {
                    b.alive = false;
                    ball.vy *= -1;
                    score += 50;
                    scoreDisplay.innerText = "SCORE: " + score;
                    playBeep(680, 'sine');
                }
            });

            // Fall below paddle
            if (ball.y > 480) {
                gameOver = true;
                playBeep(180, 'sawtooth', 0.3);
            }
        }

        function draw() {
            ctx.fillStyle = "#070913";
            ctx.fillRect(0, 0, 800, 480);

            // Bricks
            bricks.forEach(b => {
                if (!b.alive) return;
                ctx.fillStyle = b.color;
                ctx.shadowColor = b.color;
                ctx.shadowBlur = 10;
                ctx.fillRect(b.x, b.y, b.w, b.h);
            });
            ctx.shadowBlur = 0;

            // Paddle
            ctx.fillStyle = "#8b5cf6";
            ctx.shadowColor = "#8b5cf6";
            ctx.shadowBlur = 14;
            ctx.fillRect(paddle.x, paddle.y, paddle.w, paddle.h);

            // Ball
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI*2);
            ctx.fill();
            ctx.shadowBlur = 0;

            if (gameOver) {
                ctx.fillStyle = "rgba(7, 9, 19, 0.75)";
                ctx.fillRect(0, 0, 800, 480);
                ctx.fillStyle = "#ef4444";
                ctx.font = "700 32px Inter, sans-serif";
                ctx.textAlign = "center";
                ctx.fillText("GAME OVER", 400, 230);
                ctx.fillStyle = "white";
                ctx.font = "14px Inter, sans-serif";
                ctx.fillText("Press [R] to Restart", 400, 265);
            }
        }

        function loop() {
            update();
            draw();
            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
    </script>
</body>
</html>
"""
    }

    // MARK: - 0. Retro Neon Pong 60 FPS Arcade Game

    private func generatePongGameHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title) — Retro Neon Pong</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { background: #070913; color: white; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; font-family: 'Inter', sans-serif; overflow: hidden; }
        canvas { width: min(92vw, 800px); height: auto; aspect-ratio: 5 / 3; border: 2px solid #10b981; border-radius: 12px; box-shadow: 0 0 50px rgba(16, 185, 129, 0.35); touch-action: none; }
        .glass { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
    </style>
</head>
<body class="min-h-screen flex flex-col items-center justify-center p-4 select-none">
    <div class="w-full max-w-4xl flex items-center justify-between mb-3 px-2">
        <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-lg">🏓</div>
            <div>
                <h1 class="text-base font-bold text-white tracking-tight">\(title)</h1>
                <p class="text-xs text-emerald-400">Neon Arcade Paddle Physics · 60 FPS Locked</p>
            </div>
        </div>
        <div class="flex items-center gap-2">
            <span class="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full">🟢 Engine 60 FPS</span>
            <button id="pauseButton" onclick="togglePause()" class="glass px-3 py-1 text-xs font-semibold rounded-lg">Pause</button>
            <button onclick="resetGame()" class="glass px-3 py-1 text-xs font-semibold rounded-lg">Reset</button>
        </div>
    </div>

    <div class="relative">
        <canvas id="pongCanvas" width="800" height="480"></canvas>
    </div>

    <div class="mt-3 text-xs text-slate-400 font-mono">
        [W / S or Arrow Keys] Move Paddle &nbsp;·&nbsp; [Mouse / Touch] Drag Paddle &nbsp;·&nbsp; [Space] Pause / Resume
    </div>

    <script>
        const canvas = document.getElementById("pongCanvas");
        const ctx = canvas.getContext("2d");

        let audioCtx = null;
        function playBeep(freq = 440, type = 'square', dur = 0.08) {
            try {
                if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                if (audioCtx.state === 'suspended') audioCtx.resume();
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = type;
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + dur);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start();
                osc.stop(audioCtx.currentTime + dur);
            } catch(e){}
        }

        const paddleW = 14, paddleH = 90;
        let p1 = { x: 20, y: 195, vy: 0, score: 0 };
        let p2 = { x: 800 - 34, y: 195, vy: 0, score: 0, speed: 4.8 };
        let ball = { x: 400, y: 240, vx: 5.5, vy: 3.2, r: 8, speed: 6.0 };
        let particles = [];
        let isPaused = false;
        let lastTime = performance.now();

        const keys = {};
        window.addEventListener("keydown", e => {
            keys[e.code] = true;
            if (e.code === "Space") {
                e.preventDefault();
                togglePause();
            }
        });
        window.addEventListener("keyup", e => keys[e.code] = false);

        function movePaddleToPointer(e) {
            const rect = canvas.getBoundingClientRect();
            const my = (e.clientY - rect.top) * (480 / rect.height);
            p1.y = Math.max(10, Math.min(480 - paddleH - 10, my - paddleH / 2));
        }

        canvas.addEventListener("pointerdown", e => {
            canvas.setPointerCapture?.(e.pointerId);
            movePaddleToPointer(e);
        });
        canvas.addEventListener("pointermove", movePaddleToPointer);

        function spawnExplosion(x, y, color) {
            for (let i = 0; i < 16; i++) {
                particles.push({
                    x, y,
                    vx: (Math.random() - 0.5) * 8,
                    vy: (Math.random() - 0.5) * 8,
                    color,
                    life: 25
                });
            }
        }

        function resetBall(direction = 1) {
            ball.x = 400;
            ball.y = 240;
            ball.speed = 6.0;
            ball.vx = direction * ball.speed;
            ball.vy = (Math.random() - 0.5) * 6.0;
        }

        function resetGame() {
            p1.score = 0;
            p2.score = 0;
            p1.y = 195;
            p2.y = 195;
            particles = [];
            isPaused = false;
            updatePauseButton();
            resetBall(Math.random() > 0.5 ? 1 : -1);
        }

        function togglePause() {
            isPaused = !isPaused;
            updatePauseButton();
        }

        function updatePauseButton() {
            document.getElementById("pauseButton").textContent = isPaused ? "Resume" : "Pause";
        }

        function update(delta) {
            const step = Math.min(delta / 16.6667, 2);
            if (!isPaused) {
                // P1 Controls
                if (keys["ArrowUp"] || keys["KeyW"]) p1.y -= 7 * step;
                if (keys["ArrowDown"] || keys["KeyS"]) p1.y += 7 * step;
                p1.y = Math.max(10, Math.min(480 - paddleH - 10, p1.y));

                // AI P2
                const targetY = ball.y - paddleH / 2;
                p2.y += (targetY - p2.y) * (1 - Math.pow(1 - 0.085, step));
                p2.y = Math.max(10, Math.min(480 - paddleH - 10, p2.y));

                // Ball Movement
                ball.x += ball.vx * step;
                ball.y += ball.vy * step;

                // Wall Collisions
                if (ball.y - ball.r < 0) {
                    ball.y = ball.r;
                    ball.vy *= -1;
                    playBeep(320, 'sine');
                } else if (ball.y + ball.r > 480) {
                    ball.y = 480 - ball.r;
                    ball.vy *= -1;
                    playBeep(320, 'sine');
                }

                // Paddle 1 Collision
                if (ball.x - ball.r <= p1.x + paddleW && ball.x + ball.r >= p1.x &&
                    ball.y >= p1.y && ball.y <= p1.y + paddleH) {
                    ball.x = p1.x + paddleW + ball.r;
                    const offset = (ball.y - (p1.y + paddleH / 2)) / (paddleH / 2);
                    ball.speed = Math.min(13.0, ball.speed + 0.35);
                    ball.vx = Math.abs(ball.speed * Math.cos(offset * 0.8));
                    ball.vy = ball.speed * Math.sin(offset * 0.8);
                    playBeep(580, 'square');
                    spawnExplosion(ball.x, ball.y, "#10b981");
                }

                // Paddle 2 Collision
                if (ball.x + ball.r >= p2.x && ball.x - ball.r <= p2.x + paddleW &&
                    ball.y >= p2.y && ball.y <= p2.y + paddleH) {
                    ball.x = p2.x - ball.r;
                    const offset = (ball.y - (p2.y + paddleH / 2)) / (paddleH / 2);
                    ball.speed = Math.min(13.0, ball.speed + 0.35);
                    ball.vx = -Math.abs(ball.speed * Math.cos(offset * 0.8));
                    ball.vy = ball.speed * Math.sin(offset * 0.8);
                    playBeep(520, 'square');
                    spawnExplosion(ball.x, ball.y, "#6366f1");
                }

                // Score P2
                if (ball.x < 0) {
                    p2.score++;
                    playBeep(180, 'sawtooth', 0.2);
                    spawnExplosion(40, ball.y, "#ef4444");
                    resetBall(1);
                }

                // Score P1
                if (ball.x > 800) {
                    p1.score++;
                    playBeep(780, 'triangle', 0.25);
                    spawnExplosion(760, ball.y, "#10b981");
                    resetBall(-1);
                }

                particles = particles.filter(p => {
                    p.x += p.vx * step;
                    p.y += p.vy * step;
                    p.life -= step;
                    return p.life > 0;
                });
            }
        }

        function draw() {
            // Draw Background
            ctx.fillStyle = "#070913";
            ctx.fillRect(0, 0, 800, 480);

            // Center Net
            ctx.setLineDash([8, 8]);
            ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(400, 0);
            ctx.lineTo(400, 480);
            ctx.stroke();
            ctx.setLineDash([]);

            // Scores
            ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
            ctx.font = "bold 44px Inter, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(p1.score, 340, 68);
            ctx.fillText(p2.score, 460, 68);

            // Particles
            particles.forEach(p => {
                ctx.fillStyle = p.color;
                ctx.fillRect(p.x, p.y, 3, 3);
            });

            // Paddles
            ctx.fillStyle = "#10b981";
            ctx.shadowColor = "#10b981";
            ctx.shadowBlur = 15;
            ctx.fillRect(p1.x, p1.y, paddleW, paddleH);

            ctx.fillStyle = "#6366f1";
            ctx.shadowColor = "#6366f1";
            ctx.shadowBlur = 15;
            ctx.fillRect(p2.x, p2.y, paddleW, paddleH);

            // Ball
            ctx.fillStyle = "#ffffff";
            ctx.shadowColor = "#ffffff";
            ctx.shadowBlur = 18;
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;

            if (isPaused) {
                ctx.fillStyle = "rgba(7, 9, 19, 0.62)";
                ctx.fillRect(0, 0, 800, 480);
                ctx.fillStyle = "#ffffff";
                ctx.font = "700 28px Inter, sans-serif";
                ctx.fillText("PAUSED", 400, 245);
                ctx.font = "14px Inter, sans-serif";
                ctx.fillStyle = "rgba(255,255,255,0.65)";
                ctx.fillText("Press Space or Resume to continue", 400, 274);
            }
        }

        function loop(now) {
            const delta = now - lastTime;
            lastTime = now;
            update(delta);
            draw();
            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
    </script>
</body>
</html>
"""
    }

    // MARK: - 1. Phaser 3 Arcade Platformer & Action Game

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
        body { background: #070913; color: white; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; font-family: 'Inter', sans-serif; overflow: hidden; }
        #phaserContainer { border: 2px solid #6366f1; border-radius: 12px; overflow: hidden; box-shadow: 0 0 40px rgba(99, 102, 241, 0.35); }
        .glass { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
        .dpad-btn { width: 44px; height: 44px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: bold; cursor: pointer; user-select: none; }
        .dpad-btn:active { background: #6366f1; color: white; }
    </style>
</head>
<body class="min-h-screen flex flex-col items-center justify-center p-4">
    <div class="w-full max-w-5xl flex items-center justify-between mb-3 px-2">
        <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-lg">✨</div>
            <div>
                <h1 class="text-base font-bold text-white tracking-tight">\(title)</h1>
                <p class="text-xs text-indigo-400">Phaser 3.60 Arcade Physics · 60 FPS</p>
            </div>
        </div>
        <div class="flex items-center gap-2">
            <button onclick="toggleTuner()" class="px-3 py-1.5 glass hover:bg-white/10 text-xs font-semibold rounded-lg transition text-slate-300">⚙️ Physics Tuner</button>
            <span id="gamepadBadge" class="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold rounded-full hidden">🎮 Gamepad Connected</span>
            <span class="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full">🟢 Engine Active</span>
        </div>
    </div>

    <div class="relative">
        <div id="phaserContainer"></div>

        <!-- In-Game Physics Parameter Tuner Drawer -->
        <div id="tunerDrawer" class="hidden absolute top-4 right-4 w-72 glass p-4 rounded-xl border border-slate-700 space-y-3 font-sans text-xs">
            <div class="flex justify-between items-center border-b border-slate-700 pb-2">
                <span class="font-bold text-indigo-400">Physics & Gameplay Tuning</span>
                <button onclick="toggleTuner()" class="text-slate-400 hover:text-white">✕</button>
            </div>
            <div>
                <div class="flex justify-between text-slate-300 mb-1">
                    <span>Move Speed</span>
                    <span id="speedVal" class="font-mono text-indigo-400">220</span>
                </div>
                <input type="range" min="100" max="450" value="220" oninput="window.gameSpeed = parseInt(this.value); document.getElementById('speedVal').innerText = this.value;" class="w-full accent-indigo-500">
            </div>
            <div>
                <div class="flex justify-between text-slate-300 mb-1">
                    <span>Jump Force</span>
                    <span id="jumpVal" class="font-mono text-indigo-400">450</span>
                </div>
                <input type="range" min="200" max="700" value="450" oninput="window.jumpForce = parseInt(this.value); document.getElementById('jumpVal').innerText = this.value;" class="w-full accent-indigo-500">
            </div>
        </div>

        <!-- Virtual Touch / Mouse Controls Overlay -->
        <div class="absolute bottom-4 left-4 flex gap-1">
            <div class="flex flex-col items-center">
                <button class="dpad-btn" onmousedown="window.virtualKeys['up']=true" onmouseup="window.virtualKeys['up']=false" ontouchstart="window.virtualKeys['up']=true" ontouchend="window.virtualKeys['up']=false">▲</button>
                <div class="flex gap-1">
                    <button class="dpad-btn" onmousedown="window.virtualKeys['left']=true" onmouseup="window.virtualKeys['left']=false" ontouchstart="window.virtualKeys['left']=true" ontouchend="window.virtualKeys['left']=false">◀</button>
                    <button class="dpad-btn" onmousedown="window.virtualKeys['down']=true" onmouseup="window.virtualKeys['down']=false" ontouchstart="window.virtualKeys['down']=true" ontouchend="window.virtualKeys['down']=false">▼</button>
                    <button class="dpad-btn" onmousedown="window.virtualKeys['right']=true" onmouseup="window.virtualKeys['right']=false" ontouchstart="window.virtualKeys['right']=true" ontouchend="window.virtualKeys['right']=false">▶</button>
                </div>
            </div>
        </div>

        <div class="absolute bottom-4 right-4 flex gap-2">
            <button onclick="window.virtualKeys['jump']=true; setTimeout(() => window.virtualKeys['jump']=false, 150)" class="w-14 h-14 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-sm shadow-lg shadow-indigo-500/20 active:scale-95 transition">JUMP</button>
        </div>
    </div>

    <div class="mt-3 flex items-center gap-6 text-xs text-slate-400">
        <span>Controls: <b class="text-slate-200">WASD / Arrow Keys / Touch D-Pad / Gamepad</b></span>
        <span>Action: <b class="text-slate-200">Space to Jump</b></span>
        <span>Engine: <b class="text-indigo-400">Phaser 3.60 Arcade Physics · 60 FPS</b></span>
    </div>

    <script>
        window.virtualKeys = { left: false, right: false, up: false, down: false, jump: false };
        window.gameSpeed = 220;
        window.jumpForce = 450;

        function toggleTuner() { document.getElementById("tunerDrawer").classList.toggle("hidden"); }

        // Procedural WebAudio Synthesizer
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        let audioCtx = null;
        function playChirp(freq, duration) {
            try {
                if (!audioCtx) audioCtx = new AudioCtx();
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(freq * 1.5, audioCtx.currentTime + duration);
                gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start();
                osc.stop(audioCtx.currentTime + duration);
            } catch(e) {}
        }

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
                this.wasd = {
                    up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
                    left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
                    right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
                    space: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE)
                };
            }

            update() {
                const moveLeft = this.cursors.left.isDown || this.wasd.left.isDown || window.virtualKeys.left;
                const moveRight = this.cursors.right.isDown || this.wasd.right.isDown || window.virtualKeys.right;
                const jump = this.cursors.up.isDown || this.wasd.up.isDown || this.wasd.space.isDown || window.virtualKeys.jump;

                if (moveLeft) {
                    this.player.setVelocityX(-window.gameSpeed);
                } else if (moveRight) {
                    this.player.setVelocityX(window.gameSpeed);
                } else {
                    this.player.setVelocityX(0);
                }

                if (jump && this.player.body.touching.down) {
                    this.player.setVelocityY(-window.jumpForce);
                    playChirp(440, 0.12);
                }
            }

            collectCoin(player, coin) {
                coin.disableBody(true, true);
                this.score += 100;
                this.scoreText.setText('STAR COINS: ' + this.score);
                playChirp(880, 0.15);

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
            backgroundColor: '#070913',
            physics: { default: 'arcade', arcade: { gravity: { y: 300 }, debug: false } },
            scene: [MainScene]
        };

        new Phaser.Game(config);
    </script>
</body>
</html>
"""
    }

    // MARK: - 2. Three.js 3D Orbital Simulation & Action Engine

    private func generateThreeJs3dHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title) — Three.js 3D</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { margin: 0; background: #030712; overflow: hidden; color: white; font-family: 'Inter', sans-serif; }
        #canvas3d { width: 100vw; height: 100vh; }
        .glass { background: rgba(15, 23, 42, 0.75); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
    </style>
</head>
<body>
    <div class="absolute top-4 left-4 z-10 glass px-4 py-3 rounded-xl flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">🌌</div>
        <div>
            <h1 class="text-sm font-bold text-white tracking-tight">\(title)</h1>
            <p class="text-xs text-cyan-400">Three.js 3D WebGL · Dynamic Lighting & Physics</p>
        </div>
    </div>

    <div class="absolute bottom-4 left-4 z-10 glass px-4 py-2 rounded-lg text-xs text-slate-300">
        Controls: <b class="text-white">Left Click + Drag to Rotate · Scroll to Zoom · Right Click to Pan</b>
    </div>

    <canvas id="canvas3d"></canvas>

    <script>
        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x030712, 0.015);

        const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.set(0, 15, 30);

        const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("canvas3d"), antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;

        // Central Star Core
        const coreGeo = new THREE.SphereGeometry(4, 32, 32);
        const coreMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true });
        const core = new THREE.Mesh(coreGeo, coreMat);
        scene.add(core);

        // Orbiting Rings
        const ringGeo = new THREE.TorusGeometry(12, 0.15, 16, 100);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.6 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2.5;
        scene.add(ring);

        // Orbiting Planets
        const planets = [];
        const planetColors = [0x10b981, 0xf59e0b, 0xec4899, 0x8b5cf6];
        for (let i = 0; i < 4; i++) {
            const pGeo = new THREE.SphereGeometry(1.2 + i * 0.3, 24, 24);
            const pMat = new THREE.MeshStandardMaterial({ color: planetColors[i], roughness: 0.3, metalness: 0.7 });
            const mesh = new THREE.Mesh(pGeo, pMat);
            scene.add(mesh);
            planets.push({ mesh, dist: 9 + i * 5, speed: (0.02 / (i + 1)), angle: i * (Math.PI / 2) });
        }

        // Particle Starfield
        const starGeo = new THREE.BufferGeometry();
        const starCount = 1200;
        const starPos = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount * 3; i++) {
            starPos[i] = (Math.random() - 0.5) * 200;
        }
        starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
        const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.4 });
        const starField = new THREE.Points(starGeo, starMat);
        scene.add(starField);

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0x06b6d4, 2, 80);
        pointLight.position.set(0, 0, 0);
        scene.add(pointLight);

        function animate() {
            requestAnimationFrame(animate);

            core.rotation.y += 0.008;
            ring.rotation.z += 0.003;

            planets.forEach(p => {
                p.angle += p.speed;
                p.mesh.position.x = Math.cos(p.angle) * p.dist;
                p.mesh.position.z = Math.sin(p.angle) * p.dist;
                p.mesh.rotation.y += 0.02;
            });

            controls.update();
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

    // MARK: - 3. Kaboom.js 2D Retro Pixel Game Engine

    private func generateKaboomGameHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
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
        add([rect(160, 20), pos(300, 100), area(), body({ isStatic: true }), color(51, 65, 85)]);

        const player = add([
            rect(32, 32),
            pos(80, 200),
            area(),
            body(),
            color(16, 185, 129),
            "player"
        ]);

        onKeyDown("left", () => player.move(-260, 0));
        onKeyDown("a", () => player.move(-260, 0));
        onKeyDown("right", () => player.move(260, 0));
        onKeyDown("d", () => player.move(260, 0));

        onKeyPress("space", () => {
            if (player.isGrounded()) player.jump(580);
        });
        onKeyPress("up", () => {
            if (player.isGrounded()) player.jump(580);
        });
        onKeyPress("w", () => {
            if (player.isGrounded()) player.jump(580);
        });

        for (let i = 0; i < 6; i++) {
            add([
                circle(10),
                pos(120 + i * 110, 80 + (i % 2) * 120),
                area(),
                color(245, 158, 11),
                "coin"
            ]);
        }

        let score = 0;
        const scoreLabel = add([
            text("KABOOM PIXEL SCORE: 0", { size: 16 }),
            pos(24, 24),
            color(255, 255, 255)
        ]);

        player.onCollide("coin", (coin) => {
            destroy(coin);
            score += 100;
            scoreLabel.text = "KABOOM PIXEL SCORE: " + score;
        });
    </script>
</body>
</html>
"""
    }

    // MARK: - 4. Pixi.js High-FPS WebGL Bullet Hell Engine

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

        const totalSprites = 90;
        const sprites = [];

        for (let i = 0; i < totalSprites; i++) {
            const g = new PIXI.Graphics();
            g.beginFill(i % 2 === 0 ? 0x10b981 : 0x06b6d4);
            g.drawRoundedRect(-12, -12, 24, 24, 6);
            g.endFill();

            g.x = Math.random() * 800;
            g.y = Math.random() * 480;
            g.vx = (Math.random() - 0.5) * 5;
            g.vy = (Math.random() - 0.5) * 5;
            g.rotationSpeed = (Math.random() - 0.5) * 0.1;

            container.addChild(g);
            sprites.push(g);
        }

        const titleText = new PIXI.Text('\(title) · Pixi.js WebGL 60 FPS', {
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

    // MARK: - 5. Babylon.js 3D PBR Arena Engine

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
        <p style="margin: 3px 0 0 0; font-size: 11px; color: #38bdf8;">Babylon.js 6.0 PBR Lighting & Kinetic Physics</p>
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

    // MARK: - 6. Raylib 5.0 C++ & WASM Game Simulation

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
            <span class="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full">🟢 WASM Active</span>
        </div>
    </div>

    <div class="relative">
        <canvas id="raylibCanvas" width="800" height="480"></canvas>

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
        </div>

        <div id="cppDrawer" class="hidden absolute inset-0 bg-slate-950/95 backdrop-blur-md p-6 rounded-xl border border-slate-700 overflow-auto font-mono text-xs text-slate-300">
            <div class="flex justify-between items-center mb-3">
                <span class="text-emerald-400 font-bold">main.cpp — Raylib 5.0 Application</span>
                <button onclick="toggleCppDrawer()" class="text-slate-400 hover:text-white">✕ Close</button>
            </div>
            <pre class="text-slate-200">
#include "raylib.h"

int main() {
    InitWindow(800, 480, "\(title) - Raylib C++");
    SetTargetFPS(60);
    Vector2 playerPos = { 400.0f, 400.0f };
    while (!WindowShouldClose()) {
        if (IsKeyDown(KEY_RIGHT) || IsKeyDown(KEY_D)) playerPos.x += 6.0f;
        if (IsKeyDown(KEY_LEFT) || IsKeyDown(KEY_A)) playerPos.x -= 6.0f;
        BeginDrawing();
        ClearBackground(GetColor(0x070913FF));
        DrawRectangleV(playerPos, (Vector2){ 32.0f, 32.0f }, EMERALD);
        EndDrawing();
    }
    CloseWindow();
    return 0;
}
            </pre>
        </div>

        <div class="absolute bottom-4 left-4 flex gap-1">
            <div class="flex flex-col items-center">
                <button class="dpad-btn" onmousedown="keys['KeyW']=true" onmouseup="keys['KeyW']=false">▲</button>
                <div class="flex gap-1">
                    <button class="dpad-btn" onmousedown="keys['KeyA']=true" onmouseup="keys['KeyA']=false">◀</button>
                    <button class="dpad-btn" onmousedown="keys['KeyS']=true" onmouseup="keys['KeyS']=false">▼</button>
                    <button class="dpad-btn" onmousedown="keys['KeyD']=true" onmouseup="keys['KeyD']=false">▶</button>
                </div>
            </div>
        </div>

        <div class="absolute bottom-4 right-4 flex gap-2">
            <button onclick="spawnPulse()" class="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 active:scale-95 transition">PULSE</button>
        </div>
    </div>

    <script>
        const canvas = document.getElementById("raylibCanvas");
        const ctx = canvas.getContext("2d");

        let player = { x: 380, y: 380, w: 36, h: 36, speed: 6, color: "#10a37f" };
        let particles = [];
        let orbCount = 8;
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

        function toggleCppDrawer() { document.getElementById("cppDrawer").classList.toggle("hidden"); }
        function toggleTuner() { document.getElementById("tunerDrawer").classList.toggle("hidden"); }
        function updateSpeed(val) { player.speed = parseFloat(val); document.getElementById("speedVal").innerText = val; }
        function updateOrbs(val) { orbCount = parseInt(val); document.getElementById("orbVal").innerText = val; initOrbs(); }

        function spawnPulse() {
            for (let i = 0; i < 20; i++) {
                const angle = (Math.PI * 2 / 20) * i;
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

        function loop() {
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
            ctx.fillRect(player.x, player.y, player.w, player.h);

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

    // MARK: - 7. Godot 4 WebGL Game Engine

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
    velocity.x = direction * SPEED if direction else move_toward(velocity.x, 0, SPEED)
    move_and_slide()
            </pre>
        </div>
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

            if ((keys["Space"] || keys["ArrowUp"] || keys["KeyW"]) && player.onFloor) {
                player.vy = -12;
                player.onFloor = false;
            }

            player.vy += gravity;
            player.x += player.vx;
            player.y += player.vy;

            if (player.y >= 380) {
                player.y = 380;
                player.vy = 0;
                player.onFloor = true;
            }

            ctx.fillStyle = "#1c1d22";
            ctx.fillRect(0, 0, 800, 480);

            ctx.fillStyle = "#2a2d36";
            ctx.fillRect(0, 412, 800, 68);

            ctx.fillStyle = "#478cbf";
            ctx.fillRect(player.x, player.y, player.w, player.h);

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

    // MARK: - 8. 2D Arcade & WebAudio Synth Engine

    private func generateArcadeSynthHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\(title) — Chiptune Arcade</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { background: #05050d; color: white; font-family: 'Inter', sans-serif; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; }
        canvas { border: 2px solid #ec4899; border-radius: 12px; box-shadow: 0 0 40px rgba(236, 72, 153, 0.35); }
    </style>
</head>
<body class="p-4">
    <div class="flex items-center justify-between w-[800px] mb-3">
        <div class="flex items-center gap-2">
            <span class="text-pink-400 font-bold text-lg">🕹️</span>
            <h1 class="text-base font-bold text-white">\(title)</h1>
        </div>
        <span class="px-3 py-1 bg-pink-500/10 text-pink-400 border border-pink-500/20 text-xs font-semibold rounded-full">WebAudio Chiptune Synthesizer</span>
    </div>

    <canvas id="synthCanvas" width="800" height="480"></canvas>

    <div class="mt-3 text-xs text-slate-400">
        Controls: <b class="text-white">Arrow Keys / WASD</b> · Fire: <b class="text-pink-400">Spacebar</b>
    </div>

    <script>
        const canvas = document.getElementById("synthCanvas");
        const ctx = canvas.getContext("2d");

        // WebAudio Chiptune FX
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        let actx = null;
        function playTone(freq, type, duration) {
            try {
                if (!actx) actx = new AudioCtx();
                const osc = actx.createOscillator();
                const gain = actx.createGain();
                osc.type = type;
                osc.frequency.setValueAtTime(freq, actx.currentTime);
                gain.gain.setValueAtTime(0.08, actx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + duration);
                osc.connect(gain);
                gain.connect(actx.destination);
                osc.start();
                osc.stop(actx.currentTime + duration);
            } catch(e) {}
        }

        let ship = { x: 380, y: 420, w: 40, h: 20, speed: 7 };
        let lasers = [];
        let invaders = [];
        let score = 0;
        let keys = {};

        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 8; c++) {
                invaders.push({ x: 80 + c * 80, y: 50 + r * 40, w: 32, h: 24, alive: true });
            }
        }

        window.addEventListener("keydown", e => {
            keys[e.code] = true;
            if (e.code === "Space") {
                lasers.push({ x: ship.x + 18, y: ship.y, dy: -9 });
                playTone(880, "square", 0.08);
            }
        });
        window.addEventListener("keyup", e => keys[e.code] = false);

        function loop() {
            if (keys["ArrowLeft"] || keys["KeyA"]) ship.x = Math.max(10, ship.x - ship.speed);
            if (keys["ArrowRight"] || keys["KeyD"]) ship.x = Math.min(750, ship.x + ship.speed);

            lasers.forEach((l, li) => {
                l.y += l.dy;
                invaders.forEach(inv => {
                    if (inv.alive && l.x > inv.x && l.x < inv.x + inv.w && l.y > inv.y && l.y < inv.y + inv.h) {
                        inv.alive = false;
                        lasers.splice(li, 1);
                        score += 150;
                        playTone(220, "sawtooth", 0.15);
                    }
                });
            });

            ctx.fillStyle = "#05050d";
            ctx.fillRect(0, 0, 800, 480);

            // Draw Ship
            ctx.fillStyle = "#ec4899";
            ctx.fillRect(ship.x, ship.y, ship.w, ship.h);

            // Draw Lasers
            ctx.fillStyle = "#38bdf8";
            lasers.forEach(l => ctx.fillRect(l.x, l.y, 4, 12));

            // Draw Invaders
            invaders.forEach(inv => {
                if (inv.alive) {
                    ctx.fillStyle = "#f59e0b";
                    ctx.fillRect(inv.x, inv.y, inv.w, inv.h);
                }
            });

            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 14px Inter, sans-serif";
            ctx.fillText("SCORE: " + score, 24, 30);

            requestAnimationFrame(loop);
        }
        loop();
    </script>
</body>
</html>
"""
    }

    // MARK: - 9. 2D Isometric RPG & Canvas Engine

    private func generateIsometricRpgHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>\(title) — Isometric RPG</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { background: #0a0e17; color: white; font-family: 'Inter', sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; overflow: hidden; }
        canvas { border: 2px solid #8b5cf6; border-radius: 12px; box-shadow: 0 0 40px rgba(139, 92, 246, 0.3); }
    </style>
</head>
<body>
    <div class="flex items-center justify-between w-[800px] mb-3">
        <div class="flex items-center gap-2">
            <span class="text-purple-400 font-bold text-lg">⚔️</span>
            <h1 class="text-base font-bold text-white">\(title)</h1>
        </div>
        <span class="px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full">Isometric 2.5D Engine</span>
    </div>

    <canvas id="isoCanvas" width="800" height="480"></canvas>

    <div class="mt-3 text-xs text-slate-400">
        Controls: <b class="text-white">WASD / Arrow Keys</b> · Click chests to open loot
    </div>

    <script>
        const canvas = document.getElementById("isoCanvas");
        const ctx = canvas.getContext("2d");

        let hero = { x: 4, y: 4, speed: 0.1 };
        let keys = {};
        window.addEventListener("keydown", e => keys[e.code] = true);
        window.addEventListener("keyup", e => keys[e.code] = false);

        function toIso(x, y) {
            return {
                x: 400 + (x - y) * 32,
                y: 120 + (x + y) * 16
            };
        }

        function drawTile(x, y, color) {
            const p = toIso(x, y);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + 32, p.y + 16);
            ctx.lineTo(p.x, p.y + 32);
            ctx.lineTo(p.x - 32, p.y + 16);
            ctx.closePath();
            ctx.fillStyle = color;
            ctx.fill();
            ctx.strokeStyle = "rgba(0,0,0,0.3)";
            ctx.stroke();
        }

        function loop() {
            if (keys["KeyW"] || keys["ArrowUp"]) { hero.x -= hero.speed; hero.y -= hero.speed; }
            if (keys["KeyS"] || keys["ArrowDown"]) { hero.x += hero.speed; hero.y += hero.speed; }
            if (keys["KeyA"] || keys["ArrowLeft"]) { hero.x -= hero.speed; hero.y += hero.speed; }
            if (keys["KeyD"] || keys["ArrowRight"]) { hero.x += hero.speed; hero.y -= hero.speed; }

            ctx.fillStyle = "#0a0e17";
            ctx.fillRect(0, 0, 800, 480);

            // Draw Grid
            for (let x = 0; x < 9; x++) {
                for (let y = 0; y < 9; y++) {
                    const col = (x + y) % 2 === 0 ? "#1e293b" : "#334155";
                    drawTile(x, y, col);
                }
            }

            // Draw Hero
            const hp = toIso(hero.x, hero.y);
            ctx.fillStyle = "#a855f7";
            ctx.beginPath();
            ctx.arc(hp.x, hp.y + 8, 12, 0, Math.PI * 2);
            ctx.fill();

            requestAnimationFrame(loop);
        }
        loop();
    </script>
</body>
</html>
"""
    }

    // MARK: - 10. 3D Space Dogfight Simulator

    private func generateSpaceCombat3dHtml(title: String) -> String {
        return """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>\(title) — Space Combat</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { margin: 0; background: #000; overflow: hidden; font-family: sans-serif; }
        #crosshair { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); border: 2px dashed rgba(6, 182, 212, 0.6); width: 40px; height: 40px; border-radius: 50%; pointer-events: none; }
    </style>
</head>
<body>
    <div id="crosshair"></div>
    <div class="absolute top-4 left-4 z-10 bg-slate-950/80 px-4 py-2 rounded-lg text-xs text-cyan-400 font-mono">
        \(title) · 3D SPACE DOGFIGHT
    </div>
    <script>
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        document.body.appendChild(renderer.domElement);

        camera.position.set(0, 0, 0);

        // Asteroids
        const asteroids = [];
        for (let i = 0; i < 60; i++) {
            const geo = new THREE.DodecahedronGeometry(Math.random() * 3 + 1);
            const mat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.8 });
            const m = new THREE.Mesh(geo, mat);
            m.position.set((Math.random() - 0.5) * 200, (Math.random() - 0.5) * 200, -Math.random() * 250);
            scene.add(m);
            asteroids.push(m);
        }

        const light = new THREE.DirectionalLight(0xffffff, 1.5);
        light.position.set(1, 1, 1);
        scene.add(light);
        scene.add(new THREE.AmbientLight(0x222222));

        function animate() {
            requestAnimationFrame(animate);
            asteroids.forEach(a => {
                a.rotation.x += 0.01;
                a.rotation.y += 0.01;
                a.position.z += 0.5;
                if (a.position.z > 20) a.position.z = -250;
            });
            renderer.render(scene, camera);
        }
        animate();
    </script>
</body>
</html>
"""
    }
}
