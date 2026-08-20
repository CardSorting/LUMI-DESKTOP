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
    case all = "All Games"
    case arcade2d = "2D Arcade & Retro"
    case physics3d = "3D & Physics"
    case wasmCpp = "WASM & C++ / Godot"
    case actionRpg = "Action & RPG"
}

/// Modern AI Game Studio Arcade & Template Gallery.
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
            Image(systemName: "gamecontroller.fill")
                .font(.system(size: 14, weight: .medium))
                .foregroundColor(LumiTheme.chatGptGreen)

            Text("Game Arcade")
                .font(.system(size: 14, weight: .bold))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Text("(\(filteredProjects.count) Games)")
                .font(.system(size: 11, weight: .medium))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            Spacer()

            Button(action: {
                withAnimation(LumiTheme.quickSpring) {
                    showCreateField.toggle()
                }
            }) {
                HStack(spacing: 4) {
                    Image(systemName: "plus")
                    Text("Prompt New Game")
                }
                .font(.system(size: 11, weight: .bold))
                .foregroundColor(.white)
                .padding(.horizontal, 10)
                .padding(.vertical, 5)
                .background(
                    RoundedRectangle(cornerRadius: 6)
                        .fill(LumiTheme.chatGptGreen)
                )
            }
            .buttonStyle(.plain)

            Button(action: onClose) {
                Image(systemName: "xmark")
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .padding(5)
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 10)
    }

    // MARK: - Filter & Search Dock

    private var filterAndSearchDock: some View {
        VStack(spacing: 8) {
            if showCreateField {
                HStack(spacing: 8) {
                    Image(systemName: "sparkles")
                        .foregroundColor(LumiTheme.chatGptGreen)

                    TextField("Describe your dream game (e.g. '3D Cyberpunk Hovercraft Racer with physics and lasers')...", text: $newProjectPrompt)
                        .textFieldStyle(.plain)
                        .font(.system(size: 12))
                        .onSubmit(createNewProject)

                    Button("Generate Game", action: createNewProject)
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(.white)
                        .padding(.horizontal, 10)
                        .padding(.vertical, 4)
                        .background(Capsule().fill(LumiTheme.chatGptGreen))
                        .buttonStyle(.plain)

                    Button("Cancel") {
                        showCreateField = false
                    }
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    .buttonStyle(.plain)
                }
                .padding(8)
                .background(
                    RoundedRectangle(cornerRadius: 8)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.03))
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 8)
                        .stroke(LumiTheme.chatGptGreen.opacity(0.5), lineWidth: 1)
                )
                .transition(.move(edge: .top).combined(with: .opacity))
            }

            HStack(spacing: 10) {
                // Category Switcher Pills
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 4) {
                        ForEach(ProjectCategoryFilter.allCases, id: \.self) { cat in
                            Button(action: {
                                withAnimation(LumiTheme.quickSpring) {
                                    selectedCategory = cat
                                    currentPage = 1
                                }
                            }) {
                                Text(cat.rawValue)
                                    .font(.system(size: 11, weight: selectedCategory == cat ? .semibold : .regular))
                                    .foregroundColor(selectedCategory == cat ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                                    .padding(.horizontal, 9)
                                    .padding(.vertical, 4)
                                    .background(
                                        RoundedRectangle(cornerRadius: 6)
                                            .fill(selectedCategory == cat ? LumiTheme.chatGptGreen.opacity(0.12) : Color.clear)
                                    )
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }

                Spacer()

                // Search Input
                HStack(spacing: 6) {
                    Image(systemName: "magnifyingglass")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                    TextField("Search games or engines...", text: $searchQuery)
                        .textFieldStyle(.plain)
                        .font(.system(size: 11))
                        .frame(width: 140)

                    if !searchQuery.isEmpty {
                        Button(action: { searchQuery = "" }) {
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
                        .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
                )

                // View Mode & Sort Dropdowns
                Picker("", selection: $sortOption) {
                    ForEach(ProjectSortOption.allCases, id: \.self) { opt in
                        Text(opt.rawValue).tag(opt)
                    }
                }
                .frame(width: 100)
                .pickerStyle(.menu)

                HStack(spacing: 2) {
                    ForEach(ProjectViewMode.allCases, id: \.self) { mode in
                        Button(action: { viewMode = mode }) {
                            Image(systemName: mode.icon)
                                .font(.system(size: 11))
                                .foregroundColor(viewMode == mode ? LumiTheme.chatGptGreen : LumiTheme.textTertiary(for: colorScheme))
                                .padding(5)
                                .background(
                                    RoundedRectangle(cornerRadius: 5)
                                        .fill(viewMode == mode ? LumiTheme.chatGptGreen.opacity(0.12) : Color.clear)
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
        VStack(spacing: 6) {
            ForEach(paginatedProjects) { project in
                HStack(spacing: 10) {
                    Image(systemName: project.archetype.systemIcon)
                        .font(.system(size: 13, weight: .medium))
                        .foregroundColor(LumiTheme.chatGptGreen)
                        .frame(width: 20)

                    VStack(alignment: .leading, spacing: 2) {
                        Text(project.name)
                            .font(.system(size: 12, weight: .semibold))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                        Text("\(project.archetype.gameGenre) · \(project.techStack.primaryFramework)")
                            .font(.system(size: 10))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    }

                    Spacer()

                    HStack(spacing: 4) {
                        Circle().fill(LumiTheme.chatGptGreen).frame(width: 4, height: 4)
                        Text("\(project.targetFps) FPS")
                            .font(.system(size: 10, weight: .bold, design: .monospaced))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    }
                    .padding(.horizontal, 6)
                    .padding(.vertical, 2)
                    .background(Capsule().fill(Color.white.opacity(0.04)))

                    Button("Play") {
                        sandboxEngine.selectProject(id: project.id)
                        onSelectProject(project)
                    }
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(LumiTheme.chatGptGreen)
                    .padding(.horizontal, 10)
                    .padding(.vertical, 4)
                    .background(RoundedRectangle(cornerRadius: 5).fill(LumiTheme.chatGptGreen.opacity(0.12)))
                    .buttonStyle(.plain)
                }
                .padding(10)
                .background(
                    RoundedRectangle(cornerRadius: 8)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.03) : Color.black.opacity(0.02))
                )
            }
        }
    }

    // MARK: - Empty State View

    private var emptyStateView: some View {
        VStack(spacing: 12) {
            Image(systemName: "gamecontroller")
                .font(.system(size: 32))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            Text("No games match '\(searchQuery)'")
                .font(.system(size: 13, weight: .semibold))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Button("Prompt New Game") {
                showCreateField = true
            }
            .font(.system(size: 11, weight: .bold))
            .foregroundColor(LumiTheme.chatGptGreen)
            .buttonStyle(.plain)
        }
    }

    // MARK: - Pagination Bar

    private var paginationBar: some View {
        HStack {
            Text("Page \(currentPage) of \(totalPages)")
                .font(.system(size: 11))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

            Spacer()

            HStack(spacing: 6) {
                Button("Previous") {
                    if currentPage > 1 {
                        withAnimation(LumiTheme.quickSpring) { currentPage -= 1 }
                    }
                }
                .disabled(currentPage == 1)
                .font(.system(size: 11))
                .buttonStyle(.plain)

                Button("Next") {
                    if currentPage < totalPages {
                        withAnimation(LumiTheme.quickSpring) { currentPage += 1 }
                    }
                }
                .disabled(currentPage == totalPages)
                .font(.system(size: 11))
                .buttonStyle(.plain)
            }
        }
    }

    // MARK: - Logic & Filtering

    private var filteredProjects: [ProductProject] {
        var list = sandboxEngine.allProjects

        switch selectedCategory {
        case .all:
            break
        case .arcade2d:
            list = list.filter { $0.archetype == .phaserGame || $0.archetype == .kaboomGame || $0.archetype == .arcade2d }
        case .physics3d:
            list = list.filter { $0.archetype == .game3d || $0.archetype == .babylon3d || $0.archetype == .spaceCombat3d }
        case .wasmCpp:
            list = list.filter { $0.archetype == .raylibCpp || $0.archetype == .godotWeb }
        case .actionRpg:
            list = list.filter { $0.archetype == .isometricRpg || $0.archetype == .pixiJs }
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
