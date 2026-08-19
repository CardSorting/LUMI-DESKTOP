import SwiftUI

public enum ProjectSortOption: String, CaseIterable {
    case newest = "Newest First"
    case oldest = "Oldest First"
    case nameAZ = "Name (A–Z)"
    case port = "Port Number"
}

public enum ProjectCategoryFilter: String, CaseIterable {
    case all = "All Projects"
    case games = "🎮 Game Engines"
    case web = "🌐 Web & SaaS"
    case dataAi = "🐍 Python & AI"
    case apisDb = "🗄️ APIs & DBs"
}

/// Project Array Grid Navigation & Selection Gallery with Multi-Page Pagination and Quick-Start Templates.
public struct ProjectGridPaginationView: View {
    @ObservedObject var sandboxEngine: UniversalSandboxEngine
    let onSelectProject: (ProductProject) -> Void
    let onClose: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var searchQuery: String = ""
    @State private var selectedCategory: ProjectCategoryFilter = .all
    @State private var selectedArchetype: ProductArchetype? = nil
    @State private var sortOption: ProjectSortOption = .newest
    @State private var currentPage: Int = 1
    @State private var itemsPerPage: Int = 6
    @State private var targetPageInput: String = ""
    @State private var newProjectPrompt: String = ""

    private let columns = [
        GridItem(.adaptive(minimum: 260, maximum: 380), spacing: 16)
    ]

    public var body: some View {
        VStack(spacing: 0) {
            // Header Bar
            headerBar

            Divider().opacity(0.3)

            // Quick-Start Template Drawer
            quickStartTemplateBar
                .padding(.horizontal, 20)
                .padding(.vertical, 8)
                .background(colorScheme == .dark ? Color(red: 0.11, green: 0.11, blue: 0.13) : Color(red: 0.96, green: 0.96, blue: 0.98))

            Divider().opacity(0.2)

            // Search, Category Filters & Sort Controls
            filterAndSortDock
                .padding(.horizontal, 20)
                .padding(.vertical, 10)

            Divider().opacity(0.2)

            // Main Grid Content with Smooth Transitions
            ScrollView {
                VStack(spacing: 16) {
                    if paginatedProjects.isEmpty {
                        emptyStateView
                            .frame(maxWidth: .infinity, minHeight: 280)
                    } else {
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
        .frame(minWidth: 760, idealWidth: 920, maxWidth: 1180, minHeight: 580, idealHeight: 680)
        .background(colorScheme == .dark ? Color(red: 0.09, green: 0.09, blue: 0.11) : Color(red: 0.98, green: 0.98, blue: 0.99))
    }

    // MARK: - Subviews

    private var headerBar: some View {
        HStack(spacing: 12) {
            Image(systemName: "square.grid.2x2.fill")
                .font(.system(size: 16, weight: .bold))
                .foregroundColor(LumiTheme.chatGptGreen)

            VStack(alignment: .leading, spacing: 1) {
                Text("Universal Software & Game Template Gallery")
                    .font(.system(size: 16, weight: .bold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                Text("Select, scaffold, and navigate across any game framework, language, or runtime")
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }

            Spacer()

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

    // MARK: - Quick-Start Template Drawer

    private var quickStartTemplateBar: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                Text("QUICK-LAUNCH:")
                    .font(.system(size: 9, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .padding(.trailing, 2)

                templateLaunchButton(title: "Raylib C++", icon: "gamecontroller.fill", color: .red, prompt: "Raylib 5.0 C++ Space Defender")
                templateLaunchButton(title: "Phaser 3", icon: "sparkles.tv.fill", color: .indigo, prompt: "Phaser 3 Star Collector Platformer")
                templateLaunchButton(title: "Kaboom 2D", icon: "play.rectangle.on.rectangle.fill", color: .green, prompt: "Kaboom.js 2D Retro Dungeon Game")
                templateLaunchButton(title: "Pixi.js WebGL", icon: "wand.and.stars", color: .cyan, prompt: "Pixi.js 2D WebGL Particle Arena")
                templateLaunchButton(title: "Babylon 3D", icon: "cube.fill", color: .teal, prompt: "Babylon.js 3D PBR Solar Simulation")
                templateLaunchButton(title: "React 18 SaaS", icon: "atom", color: .blue, prompt: "React 18 Enterprise SaaS Platform")
                templateLaunchButton(title: "Python Pyodide", icon: "terminal.fill", color: .indigo, prompt: "Python 3 & Pandas Scientific Notebook")
                templateLaunchButton(title: "SQLite WASM", icon: "cylinder.split.1x2.fill", color: .orange, prompt: "SQLite WASM Relational Database")
                templateLaunchButton(title: "GraphQL Studio", icon: "hexagon.fill", color: .pink, prompt: "GraphQL Apollo Microservice Studio")
            }
        }
    }

    private func templateLaunchButton(title: String, icon: String, color: Color, prompt: String) -> some View {
        Button(action: {
            withAnimation(LumiTheme.quickSpring) {
                let created = sandboxEngine.createProductFromPrompt(prompt)
                onSelectProject(created)
            }
        }) {
            HStack(spacing: 5) {
                Image(systemName: icon)
                    .font(.system(size: 10))
                Text(title)
                    .font(.system(size: 11, weight: .semibold))
            }
            .foregroundColor(color)
            .padding(.horizontal, 9)
            .padding(.vertical, 4)
            .background(Capsule().fill(color.opacity(0.12)))
            .overlay(Capsule().stroke(color.opacity(0.3), lineWidth: 0.8))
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

            // Row 2: Category Filter Chips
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

    // MARK: - Advanced Pagination Bar

    private var paginationBar: some View {
        HStack(spacing: 12) {
            // Stats Label
            let total = filteredProjects.count
            let startIdx = total == 0 ? 0 : (currentPage - 1) * itemsPerPage + 1
            let endIdx = min(currentPage * itemsPerPage, total)
            Text("Showing \(startIdx)–\(endIdx) of \(total) Projects")
                .font(.system(size: 11, weight: .medium))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

            // Page Size Selector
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

            // Page Navigation Controls
            HStack(spacing: 5) {
                // Previous Button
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

                // Page Pills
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

                // Next Button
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

        // Category Filter
        switch selectedCategory {
        case .all:
            break
        case .games:
            list = list.filter { $0.archetype.isGameEngine }
        case .web:
            list = list.filter { $0.archetype == .reactApp || $0.archetype == .vueApp || $0.archetype == .fullStackWeb }
        case .dataAi:
            list = list.filter { $0.archetype == .pythonDataScience || $0.archetype == .localAiMl }
        case .apisDb:
            list = list.filter { $0.archetype == .sqliteDatabase || $0.archetype == .graphQLApi || $0.archetype == .apiService || $0.archetype == .dataDashboard }
        }

        // Search Query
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

        // Sorting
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
        case .games:
            return sandboxEngine.allProjects.filter { $0.archetype.isGameEngine }.count
        case .web:
            return sandboxEngine.allProjects.filter { $0.archetype == .reactApp || $0.archetype == .vueApp || $0.archetype == .fullStackWeb }.count
        case .dataAi:
            return sandboxEngine.allProjects.filter { $0.archetype == .pythonDataScience || $0.archetype == .localAiMl }.count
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
