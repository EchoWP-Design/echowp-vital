// EchoVital für iPhone und iPad: Lernspiel für Notfall- und Intensivversorgung.
// Die komplette App ist eine Webseite im App-Paket (Ordner „web“) und läuft offline im WKWebView.
// Der Fortschritt liegt im localStorage des WebViews. Nur für Ausbildung, kein Medizinprodukt.
// Die Vollversion (Einmalkauf im App Store) steuert Kauf.swift.
import UIKit
import WebKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?

    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        window = UIWindow(frame: UIScreen.main.bounds)
        window?.backgroundColor = UIColor(red: 0x0A / 255, green: 0x0A / 255, blue: 0x0A / 255, alpha: 1)
        window?.rootViewController = AppViewController()
        window?.makeKeyAndVisible()
        return true
    }
}

final class AppViewController: UIViewController, WKNavigationDelegate {
    private var web: WKWebView!
    private let kauf = Kauf()
    private let schwarz = UIColor(red: 0x0A / 255, green: 0x0A / 255, blue: 0x0A / 255, alpha: 1)

    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = schwarz      // Statusleiste sitzt auf Schwarz wie die Kopfleiste der App
        let cfg = WKWebViewConfiguration()
        cfg.websiteDataStore = .default()   // localStorage bleibt erhalten
        // Brücke für die Vollversion: Stand vor dem Seitenstart, Befehle über messageHandlers.kauf
        cfg.userContentController.addUserScript(kauf.startSkript)
        cfg.userContentController.add(kauf, name: "kauf")
        web = WKWebView(frame: .zero, configuration: cfg)
        web.navigationDelegate = self
        kauf.web = web
        web.isOpaque = false
        web.backgroundColor = schwarz
        web.scrollView.backgroundColor = schwarz
        web.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(web)
        let g = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            web.topAnchor.constraint(equalTo: g.topAnchor),
            web.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            web.leadingAnchor.constraint(equalTo: g.leadingAnchor),
            web.trailingAnchor.constraint(equalTo: g.trailingAnchor),
        ])
        if let dir = Bundle.main.url(forResource: "web", withExtension: nil) {
            web.loadFileURL(dir.appendingPathComponent("index.html"), allowingReadAccessTo: dir)
        }
        kauf.starten()
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        kauf.senden()
    }

    // Fremde Links (falls es welche gibt) in Safari öffnen, nicht in der App
    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if let u = navigationAction.request.url, u.scheme != "file", u.scheme != "about" {
            UIApplication.shared.open(u)
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }
}
