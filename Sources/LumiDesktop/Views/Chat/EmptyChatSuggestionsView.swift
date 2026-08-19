import SwiftUI

public enum CreatorCategory: String, CaseIterable, Identifiable {
    case featured = "🌟 Featured"
    case webApps = "📱 Apps & Games"
    case documents = "✍️ Docs & Blueprints"
    case dataAnalysis = "📊 Data & Tables"
    case devTools = "🛠️ System Tools"

    public var id: String { rawValue }
}

public struct CreatorStarterCard: Identifiable {
    public let id = UUID()
    public let category: CreatorCategory
    public let title: String
    public let subtitle: String
    public let icon: String
    public let badge: String
    public let badgeColor: Color
    public let prompt: String
}

/// World-class Creator Hub and empty state inspired by Claude Artifacts, ChatGPT macOS, and Canva/Notion.
public struct EmptyChatSuggestionsView: View {
    let onSelectPrompt: (String) -> Void
    @Environment(\.colorScheme) private var colorScheme
    @State private var selectedCategory: CreatorCategory = .featured
    @State private var hoveredCardId: UUID? = nil

    private let starterCards: [CreatorStarterCard] = [
        // Featured
        CreatorStarterCard(
            category: .featured,
            title: "Modern SaaS Landing Page",
            subtitle: "Generate a responsive product page with dark mode, interactive pricing toggle, and instant live preview.",
            icon: "macwindow.badge.plus",
            badge: "Instant Preview",
            badgeColor: LumiTheme.chatGptGreen,
            prompt: "Build a sleek modern SaaS landing page with dark mode, animated hero banner, and interactive pricing tier comparison cards."
        ),
        CreatorStarterCard(
            category: .featured,
            title: "2D Arcade Game in Canvas",
            subtitle: "Create a playable retro space shooter game with physics, particle score effects, and keyboard controls.",
            icon: "gamecontroller.fill",
            badge: "Playable",
            badgeColor: LumiTheme.lumiPurple,
            prompt: "Create a playable 2D retro space shooter game using HTML5 Canvas with smooth controls, lasers, asteroids, score tracker, and particle explosions."
        ),
        CreatorStarterCard(
            category: .featured,
            title: "Product Blueprint (PRD)",
            subtitle: "Deconstruct your vision into user stories, technical architecture, and autonomous kanban tasks.",
            icon: "doc.text.fill",
            badge: "Autonomous DAG",
            badgeColor: LumiTheme.lumiElectric,
            prompt: "Draft an executive Product Requirements Document (PRD) and architecture blueprint for a collaborative AI desktop companion with zero-latency local engine."
        ),
        CreatorStarterCard(
            category: .featured,
            title: "Interactive Personal Portfolio",
            subtitle: "Showcase projects, resume experience, and dynamic skill radar charts with fluid glassmorphic styling.",
            icon: "person.crop.rectangle.fill",
            badge: "Full Stack",
            badgeColor: LumiTheme.lumiIndigo,
            prompt: "Build a modern interactive personal developer portfolio with animated project cards, skills radar, contact modal, and live theme switcher."
        ),

        // Apps & Games
        CreatorStarterCard(
            category: .webApps,
            title: "Next-Gen Analytics Dashboard",
            subtitle: "Real-time metrics, revenue trajectory charts, active user widgets, and CSV export.",
            icon: "chart.xyaxis.line",
            badge: "Live Charts",
            badgeColor: LumiTheme.lumiCyan,
            prompt: "Build a high-performance analytics dashboard web app with live SVG line charts, metrics cards, transaction table, and date filter."
        ),
        CreatorStarterCard(
            category: .webApps,
            title: "Kanban Task Board App",
            subtitle: "Drag-and-drop task workflow with swimlanes, tag filters, priority colors, and local storage persistence.",
            icon: "square.grid.3x3.fill",
            badge: "Interactive",
            badgeColor: LumiTheme.lumiAmber,
            prompt: "Create a full-featured Kanban board web app with Backlog, In Progress, QA, and Done swimlanes, task drag-and-drop, and priority labels."
        ),
        CreatorStarterCard(
            category: .webApps,
            title: "Phaser 3 / 2D Platformer Game",
            subtitle: "Side-scrolling platformer with jump mechanics, coin pickups, enemy patrol AI, and tilemaps.",
            icon: "flag.checkered",
            badge: "Canvas Engine",
            badgeColor: LumiTheme.lumiRuby,
            prompt: "Scaffold a 2D side-scrolling platformer game with player physics, double jump, coin collecting, sound effects, and enemy hazards."
        ),
        CreatorStarterCard(
            category: .webApps,
            title: "Recipe & Meal Planner",
            subtitle: "Smart grocery checklist, nutrition breakdown calculator, and visual weekly calendar.",
            icon: "fork.knife",
            badge: "Utility App",
            badgeColor: LumiTheme.chatGptGreen,
            prompt: "Build a responsive meal planning and recipe creator app with grocery list auto-generator, calories calculator, and dietary tags."
        ),

        // Documents & Blueprints
        CreatorStarterCard(
            category: .documents,
            title: "Technical Architecture Spec",
            subtitle: "Design a 3-tier monolith with zero-GC arena memory, lockless ring buffers, and time-travel snapshots.",
            icon: "point.filled.topleft.down.curvedto.point.bottomright.up",
            badge: "Architecture",
            badgeColor: LumiTheme.lumiElectric,
            prompt: "Explain the architectural advantages of the LUMI 3-tier monolithic engine, zero-GC memory allocator, and BroccoliDB snapshot frames."
        ),
        CreatorStarterCard(
            category: .documents,
            title: "Executive Pitch Deck Outline",
            subtitle: "Structured slide deck with problem, solution, market size, business model, and competitive moat.",
            icon: "rectangle.inset.filled.and.person.filled",
            badge: "Strategy",
            badgeColor: LumiTheme.claudeCoral,
            prompt: "Draft a high-impact 10-slide startup pitch deck outline for an offline-first autonomous AI desktop runtime."
        ),
        CreatorStarterCard(
            category: .documents,
            title: "API Design Specification (OpenAPI)",
            subtitle: "Standardized RESTful and WebSocket contract with error codes, authentication schemes, and schemas.",
            icon: "curlybraces",
            badge: "API Spec",
            badgeColor: LumiTheme.codexTeal,
            prompt: "Generate a complete OpenAPI 3.1 schema and markdown documentation for a high-velocity AI agent streaming endpoint."
        ),

        // Data & Tables
        CreatorStarterCard(
            category: .dataAnalysis,
            title: "Visual SQLite Database Explorer",
            subtitle: "Inspect relational tables, test SQL queries, generate migrations, and mock test datasets.",
            icon: "tablecells.fill",
            badge: "BroccoliDB",
            badgeColor: LumiTheme.lumiAmber,
            prompt: "Show how BroccoliDB manages deterministic snapshot rollback, table indices, and ACID transactions."
        ),
        CreatorStarterCard(
            category: .dataAnalysis,
            title: "Interactive Financial Forecaster",
            subtitle: "Run cash burn simulations, ARR projections, and headcount cost modeling with live sliders.",
            icon: "dollarsign.circle.fill",
            badge: "Spreadsheet",
            badgeColor: LumiTheme.chatGptGreen,
            prompt: "Build an interactive financial forecasting model in HTML/JS with revenue growth sliders, churn rate tuner, and cash runway calculator."
        ),

        // Dev & System Tools
        CreatorStarterCard(
            category: .devTools,
            title: "System Health & Doctor Audit",
            subtitle: "Check runtime sandbox integrity, permissions, Node.js runtime, and Codex auth status.",
            icon: "stethoscope",
            badge: "Substrate",
            badgeColor: LumiTheme.chatGptGreen,
            prompt: "/doctor"
        ),
        CreatorStarterCard(
            category: .devTools,
            title: "Turn Latency & Arena Benchmark",
            subtitle: "Benchmark execution latency, memory footprint, and frames-per-second performance.",
            icon: "gauge.with.needle",
            badge: "Diagnostic",
            badgeColor: LumiTheme.lumiIndigo,
            prompt: "/benchmark"
        )
    ]

    public var body: some View {
        ScrollView {
            VStack(spacing: 20) {
                Spacer().frame(height: 10)

                // Hero Emblem & Greeting
                heroHeader

                // Category Switcher Segment Bar
                categoryTabBar

                // Cards Grid
                cardsGrid

                // Natural Language Quick Suggestion Pills
                quickIntentHelperPills

                Spacer().frame(height: 20)
            }
            .padding(.horizontal, 24)
            .padding(.vertical, 16)
        }
    }

    private var heroHeader: some View {
        VStack(spacing: 12) {
            ZStack {
                Circle()
                    .fill(
                        LinearGradient(
                            colors: [LumiTheme.chatGptGreen, LumiTheme.lumiElectric],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                    )
                    .frame(width: 58, height: 58)
                    .shadow(color: LumiTheme.chatGptGreen.opacity(0.4), radius: 12, x: 0, y: 4)

                Image(systemName: "sparkles")
                    .font(.system(size: 28, weight: .bold))
                    .foregroundColor(.white)
            }

            VStack(spacing: 4) {
                Text("What would you like to create?")
                    .font(.system(size: 22, weight: .bold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                Text("Pick a template below, drop files, or describe your vision in plain English.")
                    .font(.system(size: 13))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }
        }
    }

    private var categoryTabBar: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 6) {
                ForEach(CreatorCategory.allCases) { cat in
                    Button(action: {
                        withAnimation(LumiTheme.quickSpring) {
                            selectedCategory = cat
                        }
                    }) {
                        Text(cat.rawValue)
                            .font(.system(size: 12, weight: selectedCategory == cat ? .semibold : .medium))
                            .foregroundColor(selectedCategory == cat ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                            .padding(.horizontal, 12)
                            .padding(.vertical, 6)
                            .background(
                                Capsule()
                                    .fill(selectedCategory == cat
                                          ? LumiTheme.chatGptGreen.opacity(0.14)
                                          : (colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))
                            )
                            .overlay(
                                Capsule()
                                    .stroke(selectedCategory == cat ? LumiTheme.chatGptGreen.opacity(0.4) : Color.clear, lineWidth: 0.8)
                            )
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, 4)
        }
    }

    private var currentFilteredCards: [CreatorStarterCard] {
        starterCards.filter { $0.category == selectedCategory }
    }

    private var cardsGrid: some View {
        LazyVGrid(columns: [GridItem(.flexible(), spacing: 14), GridItem(.flexible(), spacing: 14)], spacing: 14) {
            ForEach(currentFilteredCards) { card in
                Button(action: { onSelectPrompt(card.prompt) }) {
                    VStack(alignment: .leading, spacing: 10) {
                        HStack(alignment: .top) {
                            ZStack {
                                Circle()
                                    .fill(card.badgeColor.opacity(0.15))
                                    .frame(width: 34, height: 34)

                                Image(systemName: card.icon)
                                    .font(.system(size: 15, weight: .bold))
                                    .foregroundColor(card.badgeColor)
                            }

                            Spacer()

                            Text(card.badge)
                                .font(.system(size: 10, weight: .bold))
                                .foregroundColor(card.badgeColor)
                                .padding(.horizontal, 7)
                                .padding(.vertical, 2.5)
                                .background(Capsule().fill(card.badgeColor.opacity(0.12)))
                        }

                        VStack(alignment: .leading, spacing: 3) {
                            Text(card.title)
                                .font(.system(size: 13, weight: .semibold))
                                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                                .lineLimit(1)

                            Text(card.subtitle)
                                .font(.system(size: 11))
                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                .lineLimit(2)
                                .fixedSize(horizontal: false, vertical: true)
                        }

                        HStack {
                            Text("Launch Prototype")
                                .font(.system(size: 11, weight: .medium))
                                .foregroundColor(LumiTheme.chatGptGreen)

                            Image(systemName: "arrow.right")
                                .font(.system(size: 10, weight: .bold))
                                .foregroundColor(LumiTheme.chatGptGreen)
                        }
                        .padding(.top, 2)
                    }
                    .padding(14)
                    .glassCardStyle(cornerRadius: 12, isHovered: hoveredCardId == card.id)
                }
                .buttonStyle(.plain)
                .onHover { hovering in
                    hoveredCardId = hovering ? card.id : nil
                }
            }
        }
        .frame(maxWidth: 680)
    }

    private var quickIntentHelperPills: some View {
        VStack(spacing: 8) {
            Text("Popular Quick Intent Starters:")
                .font(.system(size: 11, weight: .medium))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            HStack(spacing: 8) {
                intentPill(label: "✨ Add Live Particle Confetti", prompt: "Create a celebratory landing page with an interactive confetti explosion when clicking CTA.")
                intentPill(label: "🎨 Sleek Glassmorphism Dark Mode", prompt: "Build a sleek glassmorphic settings dashboard with fluid toggle switches and vibrant glowing accents.")
                intentPill(label: "⚡️ REST API with Mock Tables", prompt: "Scaffold a RESTful API backend with in-memory JSON mock tables and automatic live test suite.")
            }
        }
        .padding(.top, 10)
    }

    private func intentPill(label: String, prompt: String) -> some View {
        Button(action: { onSelectPrompt(prompt) }) {
            Text(label)
                .font(.system(size: 11, weight: .medium))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                .padding(.horizontal, 10)
                .padding(.vertical, 5)
                .background(
                    Capsule()
                        .fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.04))
                )
                .overlay(
                    Capsule()
                        .stroke(LumiTheme.border(for: colorScheme).opacity(0.5), lineWidth: 0.6)
                )
        }
        .buttonStyle(.plain)
    }
}
