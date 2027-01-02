import Foundation

/// A copy of the progress outside the web view, whose storage the system may clear.
struct Progress {
    private let file = URL.applicationSupportDirectory.appending(path: "progress.json")

    func read() -> String? { try? String(contentsOf: file, encoding: .utf8) }

    func write(_ json: String) {
        do {
            try FileManager.default.createDirectory(
                at: .applicationSupportDirectory, withIntermediateDirectories: true)
            try Data(json.utf8).write(to: file, options: .atomic)
        } catch {
            // Without space the copy stays as it was; the page then keeps its own, which is newer.
        }
    }
}
