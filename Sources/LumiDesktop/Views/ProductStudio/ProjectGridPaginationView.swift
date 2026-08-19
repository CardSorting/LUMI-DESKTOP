import SwiftUI

public enum ProjectViewMode: String, CaseIterable {
    case grid = "Visual Grid"
    case list = "Compact List"

    public var icon: String {
        switch self {
        case .grid: return "square.grid.2x2.fill"
        case .list: return "list.bullet"
        }
    }
}

public enum ProjectSortOption: String, CaseIterable {
    case newest = "Newest First"
    case oldest = "Oldest First"
    case nameAZ = "Name (A–Z)"
    case port = "Port Number"
}

public enum ProjectCategoryFilter: String, CaseIterable {
    case all = "All Templates"
    case actionArcade = "🎮 Action & Arcade"
    case physics3d = "🚀 3D & Physics"
    case retro2d = "👾 Retro 2D"
    case dataAi = "🧠 Python & AI"
    case webSaas = "🌐 Web & SaaS"
    case apisDb = "🗄️ APIs & DBs"
}

/// World-Class Game Studio & Software Template Gallery inspired by Unity Hub and Apple App Store.
public struct ProjectGridPaginationView: View {
    @ObservedObject var sandboxEngine: UniversalSandboxEngine
    let onSelectProject: (ProductProject) -> Void
    let onClose: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var searchQuery: String = ""
    @State private var selectedCategory: ProjectCategoryFilter = .all
    @State private var viewMode: ProjectViewMode = .grid
    @State private var sortOption: ProjectSortOption = .newest
    @State private var currentPage: Int = 1
    @State private var itemsPerPage: Int = 6
    @State private var newProjectPrompt: String = ""

    private let columns = [
        GridItem(.adaptive(minimum: 270, maximum: 390), spacing: 16)
    ]

    public var body: some View {
        VStack(spacing: 0) {
            // Header Bar
            headerBar

            Divider().opacity(0.3)

            // Hero Spotlight Featured Template Banner
            heroSpotlightBanner
                .padding(.horizontal, 20)
                .padding(.vertical, 10)
                .background(colorScheme == .dark ? Color(red: 0.11, green: 0.11, blue: 0.14) : Color(red: 0.95, green: 0.95, blue: 0.97))

            Divider().opacity(0.2)

            // Search, Category Filters, View Switcher & Sort Controls
            filterAndSortDock
                .padding(.horizontal, 20)
                .padding(.vertical, 10)

            Divider().opacity(0.2)

            // Main Content Area (Grid or Compact List)
            ScrollView {
                VStack(spacing: 16) {
                    if paginatedProjects.isEmpty {
                        emptyStateView
                            .frame(maxWidth: .infinity, minHeight: 280)
                    } else if viewMode == .grid {
                        LazyVGrid(columns: columns, spacing: 16) {
                            ForEach(paginatedProjects) { project in
                                ProjectGridCardView(
                                    project: project,
                                    isActive: project.id == sandboxEngine.activeProject?.id,
                                    onSelect: {
                                        sandboxEngine.selectProject(id: project.id)
                                        onSelectProject(project)
                                    },
                                    onDelete: {
                                        withAnimation(LumiTheme.quickSpring) {
                                            sandboxEngine.deleteProject(id: project.id)
                                            validatePageBounds()
                                        }
                                    }
                                )
                            }
                        }
                        .padding(.horizontal, 20)
                        .padding(.top, 14)
                    } else {
                        // Compact List Table View
                        compactListView
                            .padding(.horizontal, 20)
                            .padding(.top, 14)
                    }
                }
                .padding(.bottom, 20)
            }

            Divider().opacity(0.3)

            // Bottom Advanced Pagination Navigation Bar
            paginationBar
                .padding(.horizontal, 20)
                .padding(.vertical, 10)
                .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(red: 0.96, green: 0.96, blue: 0.98))
        }
        .frame(minWidth: 820, idealWidth: 980, maxWidth: 1200, minHeight: 620, idealHeight: 740)
        .background(colorScheme == .dark ? Color(red: 0.09, green: 0.09, blue: 0.11) : Color(red: 0.98, green: 0.98, blue: 0.99))
    }

    // MARK: - Header Bar

    private var headerBar: some View {
        HStack(spacing: 12) {
            Image(systemName: "gamecontroller.fill")
                .font(.system(size: 17, weight: .bold))
                .foregroundColor(LumiTheme.chatGptGreen)

            VStack(alignment: .leading, spacing: 1) {
                Text("Universal Game & Software Foundry")
                    .font(.system(size: 16, weight: .bold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                Text("Scaffold, preview, and play across industry-standard game frameworks and polyglot runtimes")
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }

            Spacer()

            // View Mode Switcher
            HStack(spacing: 2) {
                ForEach(ProjectViewMode.allCases, id: \.self) { mode in
                    Button(action: { withAnimation(LumiTheme.quickSpring) { viewMode = mode } }) {
                        Image(systemName: mode.icon)
                            .font(.system(size: 11, weight: .bold))
                            .foregroundColor(viewMode == mode ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                            .frame(width: 26, height: 24)
                            .background(RoundedRectangle(cornerRadius: 6).fill(viewMode == mode ? LumiTheme.chatGptGreen.opacity(0.15) : Color.clear))
                    }
                    .buttonStyle(.plain)
                    .help(mode.rawValue)
                }
            }
            .padding(2)
            .background(RoundedRectangle(cornerRadius: 8).fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))

            // Close Button
            Button(action: onClose) {
                Image(systemName: "xmark.circle.fill")
                    .font(.system(size: 18))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 20)
        .padding(.vertical, 12)
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color.white)
    }

    // MARK: - Hero Spotlight Banner (Unity Hub / App Store Inspired)

    private var heroSpotlightBanner: some View {
        HStack(spacing: 16) {
            VStack(alignment: .leading, spacing: 6) {
                HStack(spacing: 6) {
                    Text("FEATURED GAME ENGINE STARTERS")
                        .font(.system(size: 9, weight: .black))
                        .foregroundColor(LumiTheme.chatGptGreen)
                    Circle().fill(LumiTheme.chatGptGreen).frame(width: 4, height: 4)
                    Text("1-CLICK INSTANT SCAFFOLD")
                        .font(.system(size: 9, weight: .bold))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }

                Text("Build & Play Without Limits")
                    .font(.system(size: 15, weight: .bold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                Text("Raylib 5.0 C++ · Phaser 3 Platformer · Godot 4 Web · Three.js 3D · Python Pyodide")
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }

            Spacer()

            // 1-Click Launch Buttons
            HStack(spacing: 8) {
                heroStarterPill(title: "⚡ Raylib C++", color: .red, prompt: "Raylib 5.0 C++ Space Arena")
                heroStarterPill(title: "✨ Phaser 3", color: .indigo, prompt: "Phaser 3 Star Collector Arcade Game")
                heroStarterPill(title: "🤖 Godot 4", color: .blue, prompt: "Godot 4 WebGL Platformer Arena")
                heroStarterPill(title: "🕹️ Kaboom 2D", color: .green, prompt: "Kaboom.js 2D Retro Dungeon")
            }
        }
    }

    private func heroStarterPill(title: String, color: Color, prompt: String) -> some View {
        Button(action: {
            withAnimation(LumiTheme.quickSpring) {
                let created = sandboxEngine.createProductFromPrompt(prompt)
                onSelectProject(created)
            }
        }) {
            Text(title)
                .font(.system(size: 11, weight: .bold))
                .foregroundColor(color)
                .padding(.horizontal, 10)
                .padding(.vertical, 6)
                .background(Capsule().fill(color.opacity(0.14)))
                .overlay(Capsule().stroke(color.opacity(0.35), lineWidth: 0.8))
        }
        .buttonStyle(.plain)
    }

    // MARK: - Filters & Search Dock

    private var filterAndSortDock: some View {
        VStack(spacing: 8) {
            // Row 1: Search & New Vision Input & Sort Menu
            HStack(spacing: 10) {
                // Search Input
                HStack(spacing: 8) {
                    Image(systemName: "magnifyingglass")
                        .font(.system(size: 12))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                    TextField("Search projects by framework, name, port, or runtime...", text: $searchQuery)
                        .textFieldStyle(.plain)
                        .font(.system(size: 12))
                        .onChange(of: searchQuery) { _, _ in
                            currentPage = 1
                        }

                    if !searchQuery.isEmpty {
                        Button(action: { searchQuery = ""; currentPage = 1 }) {
                            Image(systemName: "xmark.circle.fill")
                                .font(.system(size: 11))
                                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                        }
                        .buttonStyle(.plain)
                    }
                }
                .padding(.horizontal, 10)
                .padding(.vertical, 6)
                .background(
                    RoundedRectangle(cornerRadius: 8)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                )

                // Quick Prompt Create Field
                HStack(spacing: 6) {
                    TextField("+ New Project Vision...", text: $newProjectPrompt)
                        .textFieldStyle(.plain)
                        .font(.system(size: 12))

                    Button(action: createNewProject) {
                        Image(systemName: "plus.circle.fill")
                            .font(.system(size: 14, weight: .bold))
                            .foregroundColor(LumiTheme.chatGptGreen)
                    }
                    .buttonStyle(.plain)
                    .disabled(newProjectPrompt.trimmingCharacters(in: .whitespaces).isEmpty)
                }
                .padding(.horizontal, 10)
                .padding(.vertical, 6)
                .background(
                    RoundedRectangle(cornerRadius: 8)
                        .fill(LumiTheme.chatGptGreen.opacity(0.08))
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 8)
                        .stroke(LumiTheme.chatGptGreen.opacity(0.3), lineWidth: 0.8)
                )
                .frame(width: 240)

                // Sort Dropdown Menu
                Menu {
                    ForEach(ProjectSortOption.allCases, id: \.self) { opt in
                        Button(action: { sortOption = opt }) {
                            Label(opt.rawValue, systemImage: sortOption == opt ? "checkmark" : "arrow.up.arrow.down")
                        }
                    }
                } label: {
                    HStack(spacing: 4) {
                        Image(systemName: "arrow.up.arrow.down")
                            .font(.system(size: 10))
                        Text(sortOption.rawValue)
                            .font(.system(size: 11, weight: .medium))
                    }
                    .padding(.horizontal, 8)
                    .padding(.vertical, 5)
                    .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                }
                .menuStyle(.borderlessButton)
                .fixedSize()
            }

            // Row 2: Genre Category Filter Chips
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 6) {
                    ForEach(ProjectCategoryFilter.allCases, id: \.self) { cat in
                        let count = countForCategory(cat)
                        Button(action: {
                            selectedCategory = cat
                            currentPage = 1
                        }) {
                            Text("\(cat.rawValue) (\(count))")
                                .font(.system(size: 11, weight: selectedCategory == cat ? .semibold : .regular))
                                .foregroundColor(selectedCategory == cat ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                                .padding(.horizontal, 10)
                                .padding(.vertical, 4)
                                .background(
                                    Capsule().fill(selectedCategory == cat ? LumiTheme.chatGptGreen.opacity(0.14) : (colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))
                                )
                                .overlay(
                                    Capsule().stroke(selectedCategory == cat ? LumiTheme.chatGptGreen.opacity(0.4) : Color.clear, lineWidth: 0.8)
                                )
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
        }
    }

    // MARK: - Compact List View

    private var compactListView: some View {
        VStack(spacing: 4) {
            ForEach(paginatedProjects) { project in
                HStack(spacing: 12) {
                    Image(systemName: project.archetype.systemIcon)
                        .font(.system(size: 13, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                        .frame(width: 20)

                    VStack(alignment: .leading, spacing: 1) {
                        Text(project.name)
                            .font(.system(size: 13, weight: .bold))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                        Text(project.techStack.primaryFramework)
                            .font(.system(size: 10))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    }

                    Spacer()

                    // Port badge
                    Text(":\(project.localServerPort)")
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                    // Launch Button
                    Button(action: {
                        sandboxEngine.selectProject(id: project.id)
                        onSelectProject(project)
                    }) {
                        Text(project.id == sandboxEngine.activeProject?.id ? "Active" : "Launch")
                            .font(.system(size: 10, weight: .bold))
                            .foregroundColor(project.id == sandboxEngine.activeProject?.id ? LumiTheme.chatGptGreen : Color.white)
                            .padding(.horizontal, 10)
                            .padding(.vertical, 4)
                            .background(Capsule().fill(project.id == sandboxEngine.activeProject?.id ? LumiTheme.chatGptGreen.opacity(0.15) : LumiTheme.chatGptGreen))
                    }
                    .buttonStyle(.plain)
                }
                .padding(.horizontal, 14)
                .padding(.vertical, 8)
                .background(
                    RoundedRectangle(cornerRadius: 8)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.03) : Color.black.opacity(0.02))
                )
            }
        }
    }

    // MARK: - Advanced Pagination Bar

    private var paginationBar: some View {
        HStack(spacing: 12) {
            let total = filteredProjects.count
            let startIdx = total == 0 ? 0 : (currentPage - 1) * itemsPerPage + 1
            let endIdx = min(currentPage * itemsPerPage, total)
            Text("Showing \(startIdx)–\(endIdx) of \(total) Projects")
                .font(.system(size: 11, weight: .medium))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

            Menu {
                Button("6 per page") { itemsPerPage = 6; currentPage = 1 }
                Button("12 per page") { itemsPerPage = 12; currentPage = 1 }
                Button("24 per page") { itemsPerPage = 24; currentPage = 1 }
            } label: {
                Text("\(itemsPerPage) / page")
                    .font(.system(size: 10, weight: .medium))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    .padding(.horizontal, 6)
                    .padding(.vertical, 3)
                    .background(RoundedRectangle(cornerRadius: 4).fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.03)))
            }
            .menuStyle(.borderlessButton)
            .fixedSize()

            Spacer()

            HStack(spacing: 5) {
                Button(action: {
                    if currentPage > 1 {
                        withAnimation(LumiTheme.quickSpring) { currentPage -= 1 }
                    }
                }) {
                    HStack(spacing: 3) {
                        Image(systemName: "chevron.left")
                            .font(.system(size: 8, weight: .bold))
                        Text("Prev")
                            .font(.system(size: 11, weight: .medium))
                    }
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                    .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                }
                .buttonStyle(.plain)
                .disabled(currentPage <= 1)
                .opacity(currentPage <= 1 ? 0.4 : 1.0)

                ForEach(1...totalPages, id: \.self) { page in
                    Button(action: {
                        withAnimation(LumiTheme.quickSpring) { currentPage = page }
                    }) {
                        Text("\(page)")
                            .font(.system(size: 11, weight: currentPage == page ? .bold : .medium))
                            .foregroundColor(currentPage == page ? Color.white : LumiTheme.textPrimary(for: colorScheme))
                            .frame(width: 24, height: 24)
                            .background(
                                RoundedRectangle(cornerRadius: 6)
                                    .fill(currentPage == page ? LumiTheme.chatGptGreen : (colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.03)))
                            )
                    }
                    .buttonStyle(.plain)
                }

                Button(action: {
                    if currentPage < totalPages {
                        withAnimation(LumiTheme.quickSpring) { currentPage += 1 }
                    }
                }) {
                    HStack(spacing: 3) {
                        Text("Next")
                            .font(.system(size: 11, weight: .medium))
                        Image(systemName: "chevron.right")
                            .font(.system(size: 8, weight: .bold))
                    }
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                    .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                }
                .buttonStyle(.plain)
                .disabled(currentPage >= totalPages)
                .opacity(currentPage >= totalPages ? 0.4 : 1.0)
            }
        }
    }

    private var emptyStateView: some View {
        VStack(spacing: 12) {
            Image(systemName: "gamecontroller")
                .font(.system(size: 36))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            Text("No projects found matching criteria")
                .font(.system(size: 14, weight: .semibold))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

            Button(action: { searchQuery = ""; selectedCategory = .all; currentPage = 1 }) {
                Text("Clear Filters")
                    .font(.system(size: 12, weight: .medium))
                    .foregroundColor(LumiTheme.chatGptGreen)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 6)
                    .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
            }
            .buttonStyle(.plain)
        }
    }

    // MARK: - Logic & Filtering

    private var filteredProjects: [ProductProject] {
        var list = sandboxEngine.allProjects

        switch selectedCategory {
        case .all:
            break
        case .actionArcade:
            list = list.filter { $0.archetype == .raylibCpp || $0.archetype == .phaserGame || $0.archetype == .arcade2d }
        case .physics3d:
            list = list.filter { $0.archetype == .game3d || $0.archetype == .babylon3d || $0.archetype == .godotWeb }
        case .retro2d:
            list = list.filter { $0.archetype == .kaboomGame || $0.archetype == .pixiJs }
        case .dataAi:
            list = list.filter { $0.archetype == .pythonDataScience || $0.archetype == .localAiMl }
        case .webSaas:
            list = list.filter { $0.archetype == .reactApp || $0.archetype == .vueApp || $0.archetype == .fullStackWeb }
        case .apisDb:
            list = list.filter { $0.archetype == .sqliteDatabase || $0.archetype == .graphQLApi || $0.archetype == .apiService || $0.archetype == .dataDashboard }
        }

        let q = searchQuery.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if !q.isEmpty {
            list = list.filter {
                $0.name.lowercased().contains(q) ||
                $0.slug.lowercased().contains(q) ||
                $0.archetype.rawValue.lowercased().contains(q) ||
                $0.techStack.primaryFramework.lowercased().contains(q) ||
                String($0.localServerPort).contains(q)
            }
        }

        switch sortOption {
        case .newest:
            list.sort { $0.createdAt > $1.createdAt }
        case .oldest:
            list.sort { $0.createdAt < $1.createdAt }
        case .nameAZ:
            list.sort { $0.name.localizedCompare($1.name) == .orderedAscending }
        case .port:
            list.sort { $0.localServerPort < $1.localServerPort }
        }

        return list
    }

    private var totalPages: Int {
        max(1, Int(ceil(Double(filteredProjects.count) / Double(itemsPerPage))))
    }

    private var paginatedProjects: [ProductProject] {
        let list = filteredProjects
        let startIndex = (currentPage - 1) * itemsPerPage
        guard startIndex < list.count else { return [] }
        let endIndex = min(startIndex + itemsPerPage, list.count)
        return Array(list[startIndex..<endIndex])
    }

    private func countForCategory(_ cat: ProjectCategoryFilter) -> Int {
        switch cat {
        case .all:
            return sandboxEngine.allProjects.count
        case .actionArcade:
            return sandboxEngine.allProjects.filter { $0.archetype == .raylibCpp || $0.archetype == .phaserGame || $0.archetype == .arcade2d }.count
        case .physics3d:
            return sandboxEngine.allProjects.filter { $0.archetype == .game3d || $0.archetype == .babylon3d || $0.archetype == .godotWeb }.count
        case .retro2d:
            return sandboxEngine.allProjects.filter { $0.archetype == .kaboomGame || $0.archetype == .pixiJs }.count
        case .dataAi:
            return sandboxEngine.allProjects.filter { $0.archetype == .pythonDataScience || $0.archetype == .localAiMl }.count
        case .webSaas:
            return sandboxEngine.allProjects.filter { $0.archetype == .reactApp || $0.archetype == .vueApp || $0.archetype == .fullStackWeb }.count
        case .apisDb:
            return sandboxEngine.allProjects.filter { $0.archetype == .sqliteDatabase || $0.archetype == .graphQLApi || $0.archetype == .apiService || $0.archetype == .dataDashboard }.count
        }
    }

    private func validatePageBounds() {
        if currentPage > totalPages {
            currentPage = totalPages
        }
    }

    private func createNewProject() {
        let text = newProjectPrompt.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty else { return }
        newProjectPrompt = ""

        withAnimation(LumiTheme.quickSpring) {
            let created = sandboxEngine.createProductFromPrompt(text)
            onSelectProject(created)
            currentPage = 1
        }
    }
}
