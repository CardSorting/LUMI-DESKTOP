import SwiftUI

/// Project Array Grid Navigation & Selection Gallery with Multi-Page Pagination.
public struct ProjectGridPaginationView: View {
    @ObservedObject var sandboxEngine: UniversalSandboxEngine
    let onSelectProject: (ProductProject) -> Void
    let onClose: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var searchQuery: String = ""
    @State private var selectedArchetype: ProductArchetype? = nil
    @State private var currentPage: Int = 1
    @State private var itemsPerPage: Int = 6
    @State private var newProjectPrompt: String = ""

    private let columns = [
        GridItem(.adaptive(minimum: 250, maximum: 360), spacing: 16)
    ]

    public var body: some View {
        VStack(spacing: 0) {
            // Header Bar
            headerBar

            Divider().opacity(0.3)

            // Search & Archetype Filter Bar
            filterDock
                .padding(.horizontal, 20)
                .padding(.vertical, 12)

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

            // Bottom Pagination Navigation Bar
            paginationBar
                .padding(.horizontal, 20)
                .padding(.vertical, 12)
                .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(red: 0.96, green: 0.96, blue: 0.98))
        }
        .frame(minWidth: 700, idealWidth: 840, maxWidth: 1080, minHeight: 540, idealHeight: 640)
        .background(colorScheme == .dark ? Color(red: 0.09, green: 0.09, blue: 0.11) : Color(red: 0.98, green: 0.98, blue: 0.99))
    }

    // MARK: - Subviews

    private var headerBar: some View {
        HStack(spacing: 12) {
            Image(systemName: "square.grid.2x2.fill")
                .font(.system(size: 16, weight: .bold))
                .foregroundColor(LumiTheme.chatGptGreen)

            VStack(alignment: .leading, spacing: 1) {
                Text("Autonomous Project Gallery")
                    .font(.system(size: 16, weight: .bold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                Text("Select, navigate, and manage all sandboxed software creations")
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
        .padding(.vertical, 14)
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color.white)
    }

    private var filterDock: some View {
        VStack(spacing: 10) {
            // Search Input & New Quick Create
            HStack(spacing: 10) {
                HStack(spacing: 8) {
                    Image(systemName: "magnifyingglass")
                        .font(.system(size: 12))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                    TextField("Search projects by name, archetype, port, or slug...", text: $searchQuery)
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
                .padding(.vertical, 7)
                .background(
                    RoundedRectangle(cornerRadius: 8)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                )

                // Quick Prompt Create Field
                HStack(spacing: 6) {
                    TextField("+ New Project vision...", text: $newProjectPrompt)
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
                .padding(.vertical, 7)
                .background(
                    RoundedRectangle(cornerRadius: 8)
                        .fill(LumiTheme.chatGptGreen.opacity(0.08))
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 8)
                        .stroke(LumiTheme.chatGptGreen.opacity(0.3), lineWidth: 0.8)
                )
                .frame(width: 260)
            }

            // Archetype Filter Chips
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 6) {
                    filterChip(title: "All (\(sandboxEngine.allProjects.count))", isSelected: selectedArchetype == nil) {
                        selectedArchetype = nil
                        currentPage = 1
                    }

                    ForEach(ProductArchetype.allCases, id: \.self) { archetype in
                        let count = sandboxEngine.allProjects.filter { $0.archetype == archetype }.count
                        filterChip(title: "\(archetype.rawValue) (\(count))", isSelected: selectedArchetype == archetype) {
                            selectedArchetype = archetype
                            currentPage = 1
                        }
                    }
                }
            }
        }
    }

    private func filterChip(title: String, isSelected: Bool, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(title)
                .font(.system(size: 11, weight: isSelected ? .semibold : .regular))
                .foregroundColor(isSelected ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                .padding(.horizontal, 10)
                .padding(.vertical, 4)
                .background(
                    Capsule().fill(isSelected ? LumiTheme.chatGptGreen.opacity(0.14) : (colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))
                )
                .overlay(
                    Capsule().stroke(isSelected ? LumiTheme.chatGptGreen.opacity(0.4) : Color.clear, lineWidth: 0.8)
                )
        }
        .buttonStyle(.plain)
    }

    private var paginationBar: some View {
        HStack(spacing: 12) {
            // Stats Label
            let total = filteredProjects.count
            let startIdx = total == 0 ? 0 : (currentPage - 1) * itemsPerPage + 1
            let endIdx = min(currentPage * itemsPerPage, total)
            Text("Showing \(startIdx)–\(endIdx) of \(total) Projects")
                .font(.system(size: 12, weight: .medium))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

            Spacer()

            // Page Navigation Controls
            HStack(spacing: 6) {
                // Previous Button
                Button(action: {
                    if currentPage > 1 {
                        withAnimation(LumiTheme.quickSpring) { currentPage -= 1 }
                    }
                }) {
                    HStack(spacing: 4) {
                        Image(systemName: "chevron.left")
                            .font(.system(size: 9, weight: .bold))
                        Text("Previous")
                            .font(.system(size: 11, weight: .medium))
                    }
                    .padding(.horizontal, 10)
                    .padding(.vertical, 5)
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
                    HStack(spacing: 4) {
                        Text("Next")
                            .font(.system(size: 11, weight: .medium))
                        Image(systemName: "chevron.right")
                            .font(.system(size: 9, weight: .bold))
                    }
                    .padding(.horizontal, 10)
                    .padding(.vertical, 5)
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
            Image(systemName: "tray")
                .font(.system(size: 36))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            Text("No projects found matching criteria")
                .font(.system(size: 14, weight: .semibold))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

            Button(action: { searchQuery = ""; selectedArchetype = nil; currentPage = 1 }) {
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

        if let archetype = selectedArchetype {
            list = list.filter { $0.archetype == archetype }
        }

        let q = searchQuery.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if !q.isEmpty {
            list = list.filter {
                $0.name.lowercased().contains(q) ||
                $0.slug.lowercased().contains(q) ||
                $0.archetype.rawValue.lowercased().contains(q) ||
                String($0.localServerPort).contains(q)
            }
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

        withAnimation(LumiTheme.quickSpring) {
            let created = sandboxEngine.createProductFromPrompt(text)
            onSelectProject(created)
            currentPage = 1
        }
    }
}
