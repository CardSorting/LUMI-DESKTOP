import SwiftUI

public enum StudioStageTab: String, CaseIterable {
    case liveApp = "Live App"
    case kanban = "Kanban DAG"
    case blueprint = "Blueprint"
    case database = "Database"
    case apiPlayground = "APIs"
    case mobileQr = "Mobile QR"
    case release = "Release"
    case projectsGallery = "Projects ⊞"

    public var icon: String {
        switch self {
        case .liveApp: return "macwindow"
        case .kanban: return "square.grid.3x3.fill"
        case .blueprint: return "point.filled.topleft.down.curvedto.point.bottomright.up"
        case .database: return "tablecells.fill"
        case .apiPlayground: return "network"
        case .mobileQr: return "iphone.radiowaves.left.and.right"
        case .release: return "shippingbox.fill"
        case .projectsGallery: return "square.grid.2x2.fill"
        }
    }
}

/// Master Universal Product Studio coordinating the Live App Stage, Autonomous Kanban, Polyglot Runtime Specs, Database, APIs, and Project Grid.
public struct UniversalProductStudioView: View {
    @ObservedObject var sandboxEngine: UniversalSandboxEngine
    @ObservedObject var goalService: AutonomousGoalKanbanService
    let onInspectElement: (String) -> Void
    let onClose: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var selectedTab: StudioStageTab = .liveApp
    @State private var deviceFrame: DevicePreviewFrame = .desktop
    @State private var showProjectGalleryModal: Bool = false

    public var body: some View {
        VStack(spacing: 0) {
            // Top Master Header Bar
            studioHeaderBar

            Divider().opacity(0.3)

            // Autonomous Goal Progress HUD (if mission active)
            if let mission = goalService.activeMission {
                GoalProgressHUDView(mission: mission)
                    .padding(.horizontal, 12)
                    .padding(.top, 8)
            }

            // Stage Tab Bar
            stageTabBar
                .padding(.horizontal, 12)
                .padding(.vertical, 6)

            Divider().opacity(0.2)

            // Stage Active View
            ZStack {
                switch selectedTab {
                case .liveApp:
                    LiveProductPreviewView(
                        sandboxEngine: sandboxEngine,
                        deviceFrame: $deviceFrame,
                        onInspectElement: onInspectElement
                    )
                case .kanban:
                    AutonomousKanbanView(goalService: goalService)
                case .blueprint:
                    if let project = sandboxEngine.activeProject {
                        ProductBlueprintView(projectName: project.name)
                    }
                case .database:
                    if let project = sandboxEngine.activeProject {
                        VisualDatabaseExplorerView(tables: project.databaseTables)
                    }
                case .apiPlayground:
                    if let project = sandboxEngine.activeProject {
                        VisualApiPlaygroundView(endpoints: project.endpoints)
                    }
                case .mobileQr:
                    if let project = sandboxEngine.activeProject {
                        LanQrCodeView(urlString: project.lanServerUrl)
                    }
                case .release:
                    if let project = sandboxEngine.activeProject {
                        ReleaseCenterView(project: project)
                    }
                case .projectsGallery:
                    ProjectGridPaginationView(
                        sandboxEngine: sandboxEngine,
                        onSelectProject: { _ in
                            withAnimation(LumiTheme.quickSpring) {
                                selectedTab = .liveApp
                            }
                        },
                        onClose: {
                            withAnimation(LumiTheme.quickSpring) {
                                selectedTab = .liveApp
                            }
                        }
                    )
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
        .frame(minWidth: 480, idealWidth: 620, maxWidth: 840)
        .background(colorScheme == .dark ? Color(red: 0.11, green: 0.11, blue: 0.13) : Color.white)
        .sheet(isPresented: $showProjectGalleryModal) {
            ProjectGridPaginationView(
                sandboxEngine: sandboxEngine,
                onSelectProject: { _ in
                    showProjectGalleryModal = false
                },
                onClose: {
                    showProjectGalleryModal = false
                }
            )
        }
    }

    private var studioHeaderBar: some View {
        HStack(spacing: 10) {
            // Interactive Project Switcher Dropdown
            Button(action: { showProjectGalleryModal = true }) {
                if let project = sandboxEngine.activeProject {
                    HStack(spacing: 8) {
                        Image(systemName: project.archetype.systemIcon)
                            .font(.system(size: 13, weight: .semibold))
                            .foregroundColor(LumiTheme.chatGptGreen)

                        VStack(alignment: .leading, spacing: 1) {
                            HStack(spacing: 4) {
                                Text(project.name)
                                    .font(.system(size: 13, weight: .bold))
                                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                                    .lineLimit(1)
                                Image(systemName: "chevron.down")
                                    .font(.system(size: 8, weight: .bold))
                                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                            }
                            Text("\(project.archetype.rawValue) · Port \(project.localServerPort)")
                                .font(.system(size: 10))
                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        }
                    }
                    .padding(.horizontal, 6)
                    .padding(.vertical, 3)
                    .background(
                        RoundedRectangle(cornerRadius: 6)
                            .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
                    )
                } else {
                    Text("Product Studio")
                        .font(.system(size: 13, weight: .bold))
                }
            }
            .buttonStyle(.plain)
            .help("Click to switch or navigate projects array")

            Spacer()

            // Polyglot Tech Stack Spec Pill
            if let project = sandboxEngine.activeProject {
                HStack(spacing: 5) {
                    Circle()
                        .fill(LumiTheme.chatGptGreen)
                        .frame(width: 6, height: 6)
                    Text(project.techStack.primaryFramework)
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }
                .padding(.horizontal, 8)
                .padding(.vertical, 4)
                .background(
                    Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12))
                )
                .overlay(
                    Capsule().stroke(LumiTheme.chatGptGreen.opacity(0.3), lineWidth: 0.8)
                )
            }

            // Close Studio Split Button
            Button(action: onClose) {
                Image(systemName: "xmark")
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .padding(5)
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 8)
        .background(colorScheme == .dark ? Color(red: 0.13, green: 0.13, blue: 0.15) : Color(red: 0.94, green: 0.94, blue: 0.96))
    }

    private var stageTabBar: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 6) {
                ForEach(StudioStageTab.allCases, id: \.self) { tab in
                    Button(action: {
                        withAnimation(LumiTheme.quickSpring) {
                            selectedTab = tab
                        }
                    }) {
                        HStack(spacing: 5) {
                            Image(systemName: tab.icon)
                                .font(.system(size: 10))
                            Text(tab.rawValue)
                                .font(.system(size: 11, weight: .medium))
                        }
                        .foregroundColor(selectedTab == tab ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                        .padding(.horizontal, 9)
                        .padding(.vertical, 4.5)
                        .background(
                            Capsule().fill(selectedTab == tab ? LumiTheme.chatGptGreen.opacity(0.14) : Color.clear)
                        )
                        .overlay(
                            Capsule().stroke(selectedTab == tab ? LumiTheme.chatGptGreen.opacity(0.4) : Color.clear, lineWidth: 0.8)
                        )
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }
}
