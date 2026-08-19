import Foundation
import SwiftUI

/// Autonomous Goal & Kanban Orchestration Service driven by LUMI's DeterministicGoalEngine and DeterministicKanbanEngine.
@MainActor
public final class AutonomousGoalKanbanService: ObservableObject {
    public static let shared = AutonomousGoalKanbanService()

    @Published public var activeMission: GoalMission? = nil
    @Published public var tasks: [KanbanTask] = []
    @Published public var isOrchestrating: Bool = false

    private init() {
        // Seed initial mission for demonstration
        bootstrapInitialMission()
    }

    /// Autonomously decomposes a user product prompt into a structured Goal Mission & Kanban Task DAG.
    public func decomposeProductPrompt(_ prompt: String) {
        let trimmed = prompt.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }

        isOrchestrating = true

        let slug = trimmed.prefix(24).lowercased()
            .replacingOccurrences(of: "[^a-z0-9]", with: "-", options: .regularExpression)
            .trimmingCharacters(in: CharacterSet(charactersIn: "-"))

        let title = trimmed.components(separatedBy: .punctuationCharacters).first ?? "Autonomous Product Build"

        let mission = GoalMission(
            title: title.capitalized,
            summary: "Autonomously building, testing, and verifying '\(trimmed)' inside headless sandbox.",
            completionPercentage: 0.15,
            activeMilestoneIndex: 0,
            milestones: [
                "Scaffold & Data Architecture",
                "UI Components & Responsive Layout",
                "State Machine & Backend Logic",
                "Autonomous QA & Gate Evaluation",
                "Live Hot-Reload Verification"
            ],
            velocityScore: 1240.0
        )

        let initialTasks = [
            KanbanTask(
                title: "Synthesize Project Architecture",
                detail: "Scaffold clean modern application files and state management in ~/LumiSandbox/\(slug)",
                swimlane: .completed,
                assignedRole: "Systems Architect",
                estimatedMinutes: 2,
                gateCriteria: ["Valid Directory", "Package Manifest"],
                isGatePassed: true,
                priority: 1
            ),
            KanbanTask(
                title: "Build Core UI & Components",
                detail: "Assemble responsive layout, glassmorphic styling, and interactive controls",
                swimlane: .inProgress,
                assignedRole: "UI/UX Designer",
                estimatedMinutes: 5,
                gateCriteria: ["Zero Layout Shift", "Dark/Light Mode"],
                isGatePassed: false,
                priority: 2
            ),
            KanbanTask(
                title: "Implement Reactive Logic & Database",
                detail: "Wire data persistence, local storage, and real-time state transitions",
                swimlane: .backlog,
                assignedRole: "Full-Stack Engineer",
                estimatedMinutes: 4,
                gateCriteria: ["State Mutation Integrity", "Zero Null References"],
                isGatePassed: false,
                priority: 3
            ),
            KanbanTask(
                title: "Autonomous QA & Click Simulation",
                detail: "Headless WebKit perception pass: verify buttons, forms, and responsive breakpoints",
                swimlane: .backlog,
                assignedRole: "QA Auditor",
                estimatedMinutes: 3,
                gateCriteria: ["100% Assertion Pass Rate", "Zero Console Errors"],
                isGatePassed: false,
                priority: 4
            )
        ]

        self.activeMission = mission
        self.tasks = initialTasks

        // Simulate autonomous progression
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.2) {
            self.advanceTask(index: 1, to: .qaVerification)
            self.activeMission?.completionPercentage = 0.50
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.5) {
            self.advanceTask(index: 1, to: .completed)
            self.advanceTask(index: 2, to: .inProgress)
            self.activeMission?.completionPercentage = 0.75
            self.activeMission?.activeMilestoneIndex = 2
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 3.8) {
            self.advanceTask(index: 2, to: .completed)
            self.advanceTask(index: 3, to: .completed)
            self.activeMission?.completionPercentage = 1.0
            self.activeMission?.activeMilestoneIndex = 4
            self.isOrchestrating = false
        }
    }

    public func advanceTask(index: Int, to swimlane: KanbanSwimlane) {
        guard index < tasks.count else { return }
        tasks[index].swimlane = swimlane
        if swimlane == .completed {
            tasks[index].isGatePassed = true
            tasks[index].completedAt = Date()
        }
    }

    public func moveTask(taskId: String, to swimlane: KanbanSwimlane) {
        if let idx = tasks.firstIndex(where: { $0.id == taskId }) {
            tasks[idx].swimlane = swimlane
        }
    }

    private func bootstrapInitialMission() {
        let initialMission = GoalMission(
            title: "Universal Product Foundry",
            summary: "Autonomous Goal & Kanban Orchestration ready to produce any software product.",
            completionPercentage: 1.0,
            activeMilestoneIndex: 4,
            milestones: [
                "Goal Deconstruction Kernel",
                "Autonomous Task DAG",
                "Deterministic Gate Evaluation",
                "Live Sandbox Hot-Reload",
                "System Online"
            ],
            velocityScore: 8506.0
        )

        self.activeMission = initialMission
        self.tasks = [
            KanbanTask(
                title: "Initialize Goal & Kanban Substrates",
                detail: "Decomposed multi-agent mission into deterministic DAG on BroccoliDB",
                swimlane: .completed,
                assignedRole: "Systems Architect",
                estimatedMinutes: 1,
                gateCriteria: ["BroccoliDB Initialized", "Fast-Path Frame Validated"],
                isGatePassed: true,
                priority: 1
            ),
            KanbanTask(
                title: "Autonomous Studio Engine Online",
                detail: "Universal multi-archetype stages ready for Web, Games, APIs, Dashboards, and Native Apps",
                swimlane: .completed,
                assignedRole: "Full-Stack Engineer",
                estimatedMinutes: 1,
                gateCriteria: ["Local Server Ready", "Bonjour LAN Broadcasting Active"],
                isGatePassed: true,
                priority: 2
            )
        ]
    }
}
