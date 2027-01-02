import UniformTypeIdentifiers
import WebKit

/// Answers the requests of the web view from the bundled files, at funkelei://game/. This is the
/// other way to open the game, see FUNKELEI_OPEN in project.yml.
final class WebLoader: NSObject, WKURLSchemeHandler {
    static let scheme = "funkelei"
    static let page = URL(string: "\(scheme)://game/index.html")!

    private let folder: URL
    init(folder: URL) { self.folder = folder.standardizedFileURL }

    func webView(_ webView: WKWebView, start task: any WKURLSchemeTask) {
        guard let url = task.request.url else { return }
        let file = folder.appending(path: url.path(percentEncoded: false)).standardizedFileURL
        guard file.path.hasPrefix(folder.path + "/"), let data = try? Data(contentsOf: file) else {
            task.didFailWithError(URLError(.fileDoesNotExist))
            return
        }
        let type = UTType(filenameExtension: file.pathExtension)?.preferredMIMEType
        let response = HTTPURLResponse(
            url: url, statusCode: 200, httpVersion: "HTTP/1.1",
            headerFields: [
                "Content-Type": type ?? "application/octet-stream",
                "Content-Length": String(data.count),
            ])!
        task.didReceive(response)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: any WKURLSchemeTask) {}
}
