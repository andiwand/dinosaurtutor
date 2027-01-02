import UIKit
import WebKit

/// Shows the game of web/ in a web view. The game calls it as `funkelei` in web/js/native.js.
final class GameController: UIViewController, WKScriptMessageHandler, WKNavigationDelegate {
    private static let webFolder = Bundle.main.bundleURL.appending(path: "web")
    private static let worksheets = webFolder.appending(path: "arbeitsblaetter.pdf")

    private var web: WKWebView!
    private let progress = Progress()
    private var wantedIcon: String?
    private var iconIsChanging = false
    private var clockIsDark = true { didSet { setNeedsStatusBarAppearanceUpdate() } }

    override func loadView() {
        let configuration = WKWebViewConfiguration()
        let content = configuration.userContentController
        content.add(Messages(self), name: "funkelei")
        if let saved = progress.read() { Self.offer(saved, to: content) }
        configuration.setURLSchemeHandler(
            WebLoader(folder: Self.webFolder), forURLScheme: WebLoader.scheme)

        web = WKWebView(frame: .zero, configuration: configuration)
        web.navigationDelegate = self
        web.backgroundColor = UIColor(named: "Deep")
        web.isOpaque = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        #if DEBUG
            web.isInspectable = true
        #endif
        view = web
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        if Bundle.main.object(forInfoDictionaryKey: "FunkeleiOpen") as? String == "loader" {
            web.load(URLRequest(url: WebLoader.page))
        } else {
            web.loadFileURL(
                Self.webFolder.appending(path: "index.html"), allowingReadAccessTo: Self.webFolder)
        }
    }

    /// The page reaches the edges of the screen, so the clock is on the sky of the game.
    override var preferredStatusBarStyle: UIStatusBarStyle {
        clockIsDark ? .darkContent : .lightContent
    }

    /// Whether dark text is readable on a colour like #ffd04a.
    private static func isBright(_ css: String) -> Bool {
        guard css.count == 7, let rgb = UInt32(css.dropFirst(), radix: 16) else { return true }
        let linear = [16, 8, 0].map { pow(Double(rgb >> $0 & 0xFF) / 255, 2.2) }
        return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2] > 0.2
    }

    /// Every page that loads from now on starts with this progress.
    private static func offer(_ saved: String, to content: WKUserContentController) {
        guard let text = javaScriptText(saved) else { return }
        content.removeAllUserScripts()
        content.addUserScript(
            WKUserScript(
                source: "window.funkeleiSaved = \(text)",
                injectionTime: .atDocumentStart,
                forMainFrameOnly: true))
    }

    /// A text as a JavaScript literal.
    private static func javaScriptText(_ text: String) -> String? {
        (try? JSONEncoder().encode(text)).flatMap { String(data: $0, encoding: .utf8) }
    }

    // MARK: - Calls from the game

    func userContentController(
        _ controller: WKUserContentController, didReceive message: WKScriptMessage
    ) {
        guard let body = message.body as? [String: Any], let name = body["name"] as? String else {
            return
        }
        let texts = (body["args"] as? [Any] ?? []).compactMap { $0 as? String }
        switch (name, texts.count) {
        case ("store", 1):
            progress.write(texts[0])
            Self.offer(texts[0], to: controller)
        case ("topColor", 1): clockIsDark = Self.isBright(texts[0])
        case ("theme", 1): showIcon(texts[0] == "uni" ? "Unicorn" : nil)
        case ("saveFile", 2): saveFile(name: texts[0], text: texts[1])
        case ("openWorksheets", 0): share(Self.worksheets)
        default: assertionFailure("unknown call \(name)")
        }
    }

    /// The icon of the theme; nil is the egg. iOS tells the user about every change, so it only
    /// changes if it has to. The name of an app cannot change on iOS.
    private func showIcon(_ name: String?) {
        wantedIcon = name
        guard !iconIsChanging, UIApplication.shared.alternateIconName != name else { return }
        iconIsChanging = true
        Task {
            defer { iconIsChanging = false }
            // While iOS was telling about one change, the kid may have chosen again.
            while UIApplication.shared.alternateIconName != wantedIcon {
                do {
                    try await UIApplication.shared.setAlternateIconName(wantedIcon)
                } catch {
                    return  // The next call from the game tries again.
                }
            }
        }
    }

    private func saveFile(name: String, text: String) {
        // The name comes from the name of a kid, so only its last part counts.
        let file = FileManager.default.temporaryDirectory
            .appending(path: (name as NSString).lastPathComponent)
        do {
            try Data(text.utf8).write(to: file, options: .atomic)
            share(file) { try? FileManager.default.removeItem(at: file) }
        } catch {
            // The game has the words for it, in its own language.
            web.evaluateJavaScript("document.getElementById('impMsg').textContent = t().noSave")
        }
    }

    /// The share sheet also saves to Files and prints.
    private func share(_ file: URL, then done: @escaping () -> Void = {}) {
        let sheet = UIActivityViewController(activityItems: [file], applicationActivities: nil)
        // After an activity that was given up, the sheet is open again.
        sheet.completionWithItemsHandler = { activity, finished, _, _ in
            if finished || activity == nil { done() }
        }
        sheet.popoverPresentationController?.sourceView = view
        sheet.popoverPresentationController?.sourceRect = CGRect(
            x: view.bounds.midX, y: view.bounds.midY, width: 0, height: 0)
        sheet.popoverPresentationController?.permittedArrowDirections = []
        present(sheet, animated: true)
    }

    // MARK: - WKNavigationDelegate

    /// Only what is in the app opens: the game and its privacy page.
    func webView(
        _ webView: WKWebView, decidePolicyFor action: WKNavigationAction
    ) async -> WKNavigationActionPolicy {
        let url = action.request.url
        return url?.isFileURL == true || url?.scheme == WebLoader.scheme ? .allow : .cancel
    }

    /// The system can stop the process of the page in the background.
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { webView.reload() }
}

/// The web view keeps its message handler for good, so it gets one that does not keep the controller.
private final class Messages: NSObject, WKScriptMessageHandler {
    private weak var target: GameController?
    init(_ target: GameController) { self.target = target }

    func userContentController(
        _ controller: WKUserContentController, didReceive message: WKScriptMessage
    ) {
        target?.userContentController(controller, didReceive: message)
    }
}
