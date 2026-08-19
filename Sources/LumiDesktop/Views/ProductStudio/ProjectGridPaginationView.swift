import SwiftUI

public enum ProjectViewMode: String, CaseIterable {
    case grid = "Grid"
    case list = "List"

    public var icon: String {
        switch self {
        case .grid: return "square.grid.2x2"
        case .list: return "list.bullet"
        }
    }
}

public enum ProjectSortOption: String, CaseIterable {
    case newest = "Newest"
    case oldest = "Oldest"
    case nameAZ = "Name (A–Z)"
    case port = "Port"
}

public enum ProjectCategoryFilter: String, CaseIterable {
    case all = "All"
    case games = "Games"
    case physics3d = "3D & Physics"
    case dataAi = "AI & Python"
    case webSaas = "Web"
    case apisDb = "APIs & DB"
}

/// Minimalist, flattened project studio and template gallery.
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
    @State private var itemsPerPage: Int = 8
    @State private var newProjectPrompt: String = ""
    @State private var showCreateField: Bool = false

    private let columns = [
        GridItem(.adaptive(minimum: 260, maximum: 360), spacing: 14)
    ]

    public var body: some View {
        VStack(spacing: 0) {
            // Header Bar
            headerBar

            Divider().opacity(0.2)

            // Minimalist Filter & Search Bar
            filterAndSearchDock
                .padding(.horizontal, 16)
                .padding(.vertical, 8)

            Divider().opacity(0.15)

            // Main Content Area (Grid or Compact List)
            ScrollView {
                VStack(spacing: 12) {
                    if paginatedProjects.isEmpty {
                        emptyStateView
                            .frame(maxWidth: .infinity, minHeight: 240)
                    } else if viewMode == .grid {
                        LazyVGrid(columns: columns, spacing: 12) {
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
                        .padding(.horizontal, 16)
                        .padding(.top, 12)
                    } else {
                        compactListView
                            .padding(.horizontal, 16)
                            .padding(.top, 12)
                    }
                }
                .padding(.bottom, 16)
            }

            Divider().opacity(0.2)

            // Bottom Pagination Bar
            paginationBar
                .padding(.horizontal, 16)
                .padding(.vertical, 8)
        }
        .frame(minWidth: 780, idealWidth: 920, maxWidth: 1100, minHeight: 560, idealHeight: 680)
        .background(colorScheme == .dark ? Color(red: 0.10, green: 0.10, blue: 0.12) : Color(red: 0.98, green: 0.98, blue: 0.99))
    }

    // MARK: - Header Bar

    private var headerBar: some View {
        HStack(spacing: 10) {
            Image(systemName: "square.grid.2x2")
                .font(.system(size: 14, weight: .medium))
                .foregroundColor(LumiTheme.chatGptGreen)

            Text("Projects")
                .font(.system(size: 14, weight: .semibold))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Text("\(sandboxEngine.allProjects.count)")
                .font(.system(size: 11, weight: .medium, design: .monospaced))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                .padding(.horizontal, 6)
                .padding(.vertical, 1.5)
                .background(
                    RoundedRectangle(cornerRadius: 4)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                )

            Spacer()

            // View Mode Switcher
            HStack(spacing: 2) {
                ForEach(ProjectViewMode.allCases, id: \.self) { mode in
                    Button(action: { withAnimation(LumiTheme.quickSpring) { viewMode = mode } }) {
                        Image(systemName: mode.icon)
                            .font(.system(size: 11, weight: .medium))
                            .foregroundColor(viewMode == mode ? LumiTheme.textPrimary(for: colorScheme) : LumiTheme.textTertiary(for: colorScheme))
                            .frame(width: 24, height: 22)
                            .background(
                                RoundedRectangle(cornerRadius: 4)
                                    .fill(viewMode == mode ? (colorScheme == .dark ? Color.white.opacity(0.12) : Color.black.opacity(0.08)) : Color.clear)
                            )
                    }
                    .buttonStyle(.plain)
                    .help(mode.rawValue)
                }
            }
            .padding(2)
            .background(
                RoundedRectangle(cornerRadius: 6)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
            )

            // Close Button
            Button(action: onClose) {
                Image(systemName: "xmark")
                    .font(.system(size: 11, weight: .semibold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .frame(width: 22, height: 22)
                    .background(
                        RoundedRectangle(cornerRadius: 4)
                            .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
                    )
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 10)
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color.white)
    }

    // MARK: - Filter & Search Dock

    private var filterAndSearchDock: some View {
        HStack(spacing: 12) {
            // Category Tabs (Flat, text-based)
            HStack(spacing: 4) {
                ForEach(ProjectCategoryFilter.allCases, id: \.self) { cat in
                    Button(action: {
                        selectedCategory = cat
                        currentPage = 1
                    }) {
                        Text(cat.rawValue)
                            .font(.system(size: 12, weight: selectedCategory == cat ? .semibold : .regular))
                            .foregroundColor(selectedCategory == cat ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                            .padding(.horizontal, 8)
                            .padding(.vertical, 4)
                            .background(
                                RoundedRectangle(cornerRadius: 5)
                                    .fill(selectedCategory == cat ? LumiTheme.chatGptGreen.opacity(0.12) : Color.clear)
                            )
                    }
                    .buttonStyle(.plain)
                }
            }

            Spacer()

            // Quick Create Inline Input
            if showCreateField {
                HStack(spacing: 4) {
                    TextField("Project prompt...", text: $newProjectPrompt)
                        .textFieldStyle(.plain)
                        .font(.system(size: 11))
                        .frame(width: 150)
                        .onSubmit { createNewProject() }

                    Button(action: createNewProject) {
                        Image(systemName: "arrow.up.circle.fill")
                            .font(.system(size: 13))
                            .foregroundColor(LumiTheme.chatGptGreen)
                    }
                    .buttonStyle(.plain)
                    .disabled(newProjectPrompt.trimmingCharacters(in: .whitespaces).isEmpty)

                    Button(action: { showCreateField = false; newProjectPrompt = "" }) {
                        Image(systemName: "xmark")
                            .font(.system(size: 9))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }
                    .buttonStyle(.plain)
                }
                .padding(.horizontal, 8)
                .padding(.vertical, 4)
                .background(
                    RoundedRectangle(cornerRadius: 6)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 6)
                        .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6)
                )
            } else {
                Button(action: { showCreateField = true }) {
                    HStack(spacing: 4) {
                        Image(systemName: "plus")
                            .font(.system(size: 10, weight: .semibold))
                        Text("New")
                            .font(.system(size: 11, weight: .medium))
                    }
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                    .background(
                        RoundedRectangle(cornerRadius: 6)
                            .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                    )
                }
                .buttonStyle(.plain)
            }

            // Search Input
            HStack(spacing: 6) {
                Image(systemName: "magnifyingglass")
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                TextField("Filter...", text: $searchQuery)
                    .textFieldStyle(.plain)
                    .font(.system(size: 11))
                    .frame(width: 100)
                    .onChange(of: searchQuery) { _, _ in
                        currentPage = 1
                    }

                if !searchQuery.isEmpty {
                    Button(action: { searchQuery = ""; currentPage = 1 }) {
                        Image(systemName: "xmark.circle.fill")
                            .font(.system(size: 10))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 4)
            .background(
                RoundedRectangle(cornerRadius: 6)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
            )
            .overlay(
                RoundedRectangle(cornerRadius: 6)
                    .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6)
            )

            // Sort Menu
            Menu {
                ForEach(ProjectSortOption.allCases, id: \.self) { opt in
                    Button(action: { sortOption = opt }) {
                        Label(opt.rawValue, systemImage: sortOption == opt ? "checkmark" : "")
                    }
                }
            } label: {
                HStack(spacing: 3) {
                    Image(systemName: "arrow.up.arrow.down")
                        .font(.system(size: 9))
                    Text(sortOption.rawValue)
                        .font(.system(size: 11, weight: .medium))
                }
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                .padding(.horizontal, 7)
                .padding(.vertical, 4)
                .background(
                    RoundedRectangle(cornerRadius: 6)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                )
            }
            .menuStyle(.borderlessButton)
            .fixedSize()
        }
    }

    // MARK: - Compact List View

    private var compactListView: some View {
        VStack(spacing: 4) {
            ForEach(paginatedProjects) { project in
                HStack(spacing: 10) {
                    Image(systemName: project.archetype.systemIcon)
                        .font(.system(size: 12))
                        .foregroundColor(project.id == sandboxEngine.activeProject?.id ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                        .frame(width: 18)

                    Text(project.name)
                        .font(.system(size: 12, weight: .medium))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                    Text(project.techStack.primaryFramework)
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                    Spacer()

                    Text(":\(project.localServerPort)")
                        .font(.system(size: 10, design: .monospaced))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                    Button(action: {
                        sandboxEngine.selectProject(id: project.id)
                        onSelectProject(project)
                    }) {
                        Text(project.id == sandboxEngine.activeProject?.id ? "Active" : "Open")
                            .font(.system(size: 10, weight: .medium))
                            .foregroundColor(project.id == sandboxEngine.activeProject?.id ? LumiTheme.chatGptGreen : LumiTheme.textPrimary(for: colorScheme))
                            .padding(.horizontal, 8)
                            .padding(.vertical, 3)
                            .background(
                                RoundedRectangle(cornerRadius: 4)
                                    .fill(project.id == sandboxEngine.activeProject?.id ? LumiTheme.chatGptGreen.opacity(0.12) : (colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04)))
                            )
                    }
                    .buttonStyle(.plain)
                }
                .padding(.horizontal, 10)
                .padding(.vertical, 6)
                .background(
                    RoundedRectangle(cornerRadius: 6)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.02) : Color.black.opacity(0.01))
                )
            }
        }
    }

    // MARK: - Pagination Bar

    private var paginationBar: some View {
        HStack(spacing: 10) {
            let total = filteredProjects.count
            Text("\(total) \(total == 1 ? "project" : "projects")")
                .font(.system(size: 11))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            Spacer()

            if totalPages > 1 {
                HStack(spacing: 4) {
                    Button(action: {
                        if currentPage > 1 {
                            withAnimation(LumiTheme.quickSpring) { currentPage -= 1 }
                        }
                    }) {
                        Image(systemName: "chevron.left")
                            .font(.system(size: 9, weight: .semibold))
                            .foregroundColor(currentPage > 1 ? LumiTheme.textPrimary(for: colorScheme) : LumiTheme.textTertiary(for: colorScheme).opacity(0.4))
                            .frame(width: 20, height: 20)
                            .background(
                                RoundedRectangle(cornerRadius: 4)
                                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
                            )
                    }
                    .buttonStyle(.plain)
                    .disabled(currentPage <= 1)

                    Text("\(currentPage) / \(totalPages)")
                        .font(.system(size: 11, weight: .medium, design: .monospaced))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(.horizontal, 4)

                    Button(action: {
                        if currentPage < totalPages {
                            withAnimation(LumiTheme.quickSpring) { currentPage += 1 }
                        }
                    }) {
                        Image(systemName: "chevron.right")
                            .font(.system(size: 9, weight: .semibold))
                            .foregroundColor(currentPage < totalPages ? LumiTheme.textPrimary(for: colorScheme) : LumiTheme.textTertiary(for: colorScheme).opacity(0.4))
                            .frame(width: 20, height: 20)
                            .background(
                                RoundedRectangle(cornerRadius: 4)
                                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
                            )
                    }
                    .buttonStyle(.plain)
                    .disabled(currentPage >= totalPages)
                }
            }
        }
    }

    private var emptyStateView: some View {
        VStack(spacing: 8) {
            Image(systemName: "tray")
                .font(.system(size: 24))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            Text("No matching projects")
                .font(.system(size: 12, weight: .medium))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

            Button(action: { searchQuery = ""; selectedCategory = .all; currentPage = 1 }) {
                Text("Reset Filter")
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.chatGptGreen)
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
        case .games:
            list = list.filter { $0.archetype.isGameEngine }
        case .physics3d:
            list = list.filter { $0.archetype == .game3d || $0.archetype == .babylon3d || $0.archetype == .godotWeb }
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

    private func validatePageBounds() {
        if currentPage > totalPages {
            currentPage = totalPages
        }
    }

    private func createNewProject() {
        let text = newProjectPrompt.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty else { return }
        newProjectPrompt = ""
        showCreateField = false

        withAnimation(LumiTheme.quickSpring) {
            let created = sandboxEngine.createProductFromPrompt(text)
            onSelectProject(created)
            currentPage = 1
        }
    }
}
