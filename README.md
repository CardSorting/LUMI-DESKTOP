# ⚡ LUMI Desktop — Hardened Universal Autonomous Software Foundry

A high-performance, native **macOS Swift & SwiftUI** desktop client engineered for **LUMI-JOY** with **dynamic public NPM engine auto-syncing** (`lumi-joy`), featuring an **Enterprise-Hardened Non-IDE Autonomous Software Production Foundry** powered by an **Apex Headless IDE Tool Suite** and **Autonomous Goal & Kanban Orchestration**, inspired by the modern **ChatGPT macOS desktop experience**, **Lovable**, **Bolt**, and **Raycast**.

[![Swift 6.0](https://img.shields.io/badge/Swift-6.0-FA7343?style=for-the-badge&logo=swift&logoColor=white)](https://swift.org)
[![NPM Package](https://img.shields.io/badge/npm-lumi--joy-CB3837?style=for-the-badge&logo=npm&logoColor=white)](https://www.npmjs.com/package/lumi-joy)
[![macOS 14+](https://img.shields.io/badge/macOS-14.0%2B-000000?style=for-the-badge&logo=apple&logoColor=white)](https://apple.com/macos)
[![Apex Headless IDE](https://img.shields.io/badge/Headless%20IDE-Apex%20Pass%20Suite-00D2B4?style=for-the-badge)](Sources/LumiDesktop/Services/HeadlessIDE/HeadlessLspService.swift)
[![Autonomous Kanban](https://img.shields.io/badge/Orchestration-Autonomous%20Goal%20%26%20Kanban-10A37F?style=for-the-badge)](Sources/LumiDesktop/Views/ProductStudio/AutonomousKanbanView.swift)

---

## 🎙️ Real-Time Voice Dictation & Google Web Audio "Talk Back"

LUMI Desktop features a state-of-the-art multimodal speech interaction system:

- 🎙️ **Continuous Voice-to-Text Dictation (`⌘⇧V`)**: High-accuracy real-time speech recognition with live pulsating equalizer meters, silence auto-commit, and Web Audio synthesized chimes (D5→A5 start, E5→A4 stop).
- 🔊 **Google Web Audio Speech Synthesis ("Talk Back")**: The agent reads its responses aloud using Google's Web Audio / Neural speech streaming API. Automatically strips raw code blocks and markdown syntax for natural, humanlike conversational speech.
- ⚙️ **Customizable Audio Profiles**: Select from curated voices (Google Journey, Google Studio, Google Neural2), adjust silence thresholds, and toggle hands-free audio replies.

---

## 🌐 Autonomous Public NPM Engine & Zero-Bundle Architecture

LUMI Desktop is decoupled from heavy static node binary bundles. It dynamically manages, auto-syncs, and executes the sovereign **`lumi-joy`** package directly from NPM into `~/Library/Application Support/LumiDesktop/engine`:

- 🔄 **Autonomous Background Auto-Sync**: Seamlessly checks the NPM registry on launch and updates without requiring app rebuilds.
- ⚡ **1-Click Update & Verification**: Instant `/sync-engine` slash command or Settings button with built-in sub-millisecond smoke test audit.
- 🛠️ **Developer Workspace Override**: 1-click toggle between public NPM releases and the local active TypeScript development workspace (`/Users/bozoegg/Desktop/LUMI-NEW`).

---

## 👑 Apex Headless IDE Tool Suite (Zero Code for the User)

The autonomous agent operates inside an isolated, zero-trust sandbox (`~/LumiSandbox/<project-slug>/`) equipped with frontier headless IDE instruments:

```mermaid
graph TD
    Agent[Autonomous Headless Swarm] --> VDiff[1. HeadlessVisualRegression: In-Memory Pixel Diff & WCAG AA]
    Agent --> Chaos[2. HeadlessChaosMonkey: Multi-Touch Fuzzing & Boundary Stress]
    Agent --> MockAPI[3. HeadlessApiVirtualizer: In-Sandbox MSW & Stripe/OAuth Mocks]
    Agent --> PWA[4. HeadlessPwaGenerator: Manifest & Offline Service Worker]
    Agent --> Metrics[5. HeadlessCodeMetrics: Cyclomatic Complexity & Tree-Shaking]
    Agent --> LSP[6. HeadlessLspService: Semantic Types & Diagnostics]
    Agent --> DAP[7. HeadlessDapService: Runtime State & Variable Inspector]
    Agent --> VCS[8. HeadlessVcsService: Shadow Git Micro-Branching]
    Agent --> Perf[9. HeadlessPerformanceProfiler: Web Vitals & 60 FPS]
    Agent --> Asset[10. HeadlessAssetSynthesizer: Procedural SVGs & WebAudio]
    Agent --> i18n[11. HeadlessLocalization: Multi-Language & Currency]
    Agent --> PkgMgr[12. HeadlessPackageManager: Smart CDN & Dependency Resolver]
    Agent --> TestRunner[13. HeadlessTestRunner: Assertion Harness & Quality Gates]
    Agent --> DBMigrator[14. HeadlessDatabaseMigrator: DDL Schemas & Mock Seeder]

    VDiff & Chaos & MockAPI & PWA & Metrics & LSP & DAP & VCS & Perf & Asset & i18n & PkgMgr & TestRunner & DBMigrator --> Sandbox["Hardened Zero-Trust Sandbox: ~/LumiSandbox/project/"]
    Sandbox --> Studio["Universal Product Studio (Apex Zero-Code Production)"]
```

### 1. Visual Regression & Pixel-Diffing ([`HeadlessVisualRegressionEngine.swift`](file:///Users/bozoegg/Desktop/LUMI-DESKTOP/Sources/LumiDesktop/Services/HeadlessIDE/HeadlessVisualRegressionEngine.swift))
- Performs automated in-memory visual diffing, WCAG AA color accessibility checks (14.2:1 contrast ratio), and dark/light mode balance audits.

### 2. Chaos Monkey & Boundary Stress-Tester ([`HeadlessChaosMonkeyService.swift`](file:///Users/bozoegg/Desktop/LUMI-DESKTOP/Sources/LumiDesktop/Services/HeadlessIDE/HeadlessChaosMonkeyService.swift))
- Autonomously stress-tests applications with rapid-fire clicks, extreme string boundaries, unicode fuzzing, and simulated connection drops.

### 3. Mock API & Service Worker Virtualizer ([`HeadlessApiVirtualizerService.swift`](file:///Users/bozoegg/Desktop/LUMI-DESKTOP/Sources/LumiDesktop/Services/HeadlessIDE/HeadlessApiVirtualizerService.swift))
- Synthesizes in-sandbox Service Workers simulating full-scale third-party services (Stripe checkout, OAuth JWTs, WebSockets, S3 uploads) with zero API keys required.

### 4. PWA & Offline Service Worker Generator ([`HeadlessPwaGeneratorService.swift`](file:///Users/bozoegg/Desktop/LUMI-DESKTOP/Sources/LumiDesktop/Services/HeadlessIDE/HeadlessPwaGeneratorService.swift))
- Automatically generates `manifest.json`, `sw.js` offline cache handlers, and Apple touch icons for 1-click installation to macOS Dock or iOS Home Screen.

### 5. Cyclomatic Complexity & Architecture Guard ([`HeadlessCodeMetricsGuard.swift`](file:///Users/bozoegg/Desktop/LUMI-DESKTOP/Sources/LumiDesktop/Services/HeadlessIDE/HeadlessCodeMetricsGuard.swift))
- Audits code maintainability, dead code elimination, and component modularity in the background.

---

## 🎯 Autonomous Goal & Kanban Production Foundry

When a user asks LUMI to produce any software product, LUMI **autonomously deconstructs the vision into a hierarchical goal tree and live Kanban task DAG** (`DeterministicGoalEngine` + `DeterministicKanbanEngine`) on BroccoliDB without the user ever having to ask.

---

## 🌌 Universal Software Archetypes Supported

1. 🌐 **Full-Stack Web Apps & Micro-SaaS** (React, Next.js, Vue, Tailwind, Node backend, Auth & SQLite/BroccoliDB storage).
2. 🎮 **Interactive 2D/3D Games & Simulations** (Canvas, WebGL, Three.js, Phaser, arcade simulations with high FPS and audio synthesizers).
3. 🔌 **REST APIs & Backend Microservices** (Fastify, Express, Webhooks, CRUD endpoints with embedded visual API test runner).
4. 📊 **Data Science, BI & Interactive Dashboards** (Real-time charts, filterable tabular dataset explorers, CSV/JSON ingest).
5. 🤖 **Automation Bots, Daemons & Web Scrapers** (Cron workers, background scrapers, event listeners).
6. 🖥️ **Native macOS Desktop Tools & CLI Binaries** (Swift/CLI utilities with visual GUI wrappers & 1-click launcher).

---

## 🚀 Building & Launching

### 1. Build Standalone macOS App Bundle (`LUMI.app`)
```bash
cd /Users/bozoegg/Desktop/LUMI-DESKTOP
bash scripts/build-app.sh
open build/LUMI.app
```

### 2. Run via Swift PM
```bash
cd /Users/bozoegg/Desktop/LUMI-DESKTOP
swift run
```

---

## 📜 License
Apache License 2.0. Backed by the Defensive Patent Non-Aggression Pledge.
