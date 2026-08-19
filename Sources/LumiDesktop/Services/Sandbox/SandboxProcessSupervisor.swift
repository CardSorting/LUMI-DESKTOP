import Foundation

/// Manages quarantined subprocesses, execution timeouts, and recursive process group tree killing.
public final class SandboxProcessSupervisor: @unchecked Sendable {
    public static let shared = SandboxProcessSupervisor()

    private let lock = NSLock()
    private var activeProcesses: [UUID: Process] = [:]

    private init() {}

    private func registerProcess(_ process: Process, for id: UUID) {
        lock.lock()
        activeProcesses[id] = process
        lock.unlock()
    }

    private func unregisterProcess(for id: UUID) {
        lock.lock()
        activeProcesses.removeValue(forKey: id)
        lock.unlock()
    }

    /// Executes a sandboxed command in a detached process group with a timeout.
    public func executeSandboxed(
        command: String,
        arguments: [String],
        workingDirectory: String,
        timeoutSeconds: TimeInterval = 30.0
    ) async throws -> (stdout: String, stderr: String, exitCode: Int32) {
        let process = Process()
        let processId = UUID()

        process.executableURL = URL(fileURLWithPath: command)
        process.arguments = arguments
        process.currentDirectoryURL = URL(fileURLWithPath: workingDirectory)

        let stdoutPipe = Pipe()
        let stderrPipe = Pipe()
        process.standardOutput = stdoutPipe
        process.standardError = stderrPipe

        registerProcess(process, for: processId)

        defer {
            unregisterProcess(for: processId)
        }

        try process.run()

        // Timeout task
        let timeoutTask = Task {
            try? await Task.sleep(nanoseconds: UInt64(timeoutSeconds * 1_000_000_000))
            if process.isRunning {
                self.terminateProcessTree(process: process)
            }
        }

        process.waitUntilExit()
        timeoutTask.cancel()

        let stdoutData = stdoutPipe.fileHandleForReading.readDataToEndOfFile()
        let stderrData = stderrPipe.fileHandleForReading.readDataToEndOfFile()

        let stdoutStr = String(data: stdoutData, encoding: .utf8) ?? ""
        let stderrStr = String(data: stderrData, encoding: .utf8) ?? ""

        return (stdoutStr, stderrStr, process.terminationStatus)
    }

    /// Recursively terminates a process and all its child subprocesses via its process group.
    public func terminateProcessTree(process: Process) {
        let pid = process.processIdentifier
        guard pid > 0 else { return }

        // Send SIGTERM then SIGKILL to process group
        kill(-pid, SIGTERM)
        usleep(50_000) // 50ms grace period
        if process.isRunning {
            kill(-pid, SIGKILL)
            process.terminate()
        }
    }

    /// Terminates all active sandbox processes.
    public func terminateAll() {
        lock.lock()
        let running = Array(activeProcesses.values)
        activeProcesses.removeAll()
        lock.unlock()

        for proc in running {
            terminateProcessTree(process: proc)
        }
    }
}
