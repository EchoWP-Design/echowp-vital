// Vollversion als Einmalkauf über StoreKit 2 (Produkt „echovital_vollversion“, Typ „Nicht verbrauchbar“).
//
// Die Webseite spricht über window.webkit.messageHandlers.kauf mit dieser Klasse:
//   postMessage("kaufen")            → Kauffenster des App Store
//   postMessage("wiederherstellen")  → AppStore.sync(), danach Käufe neu prüfen
//   postMessage("status")            → aktuellen Stand senden
// Beim Laden der Seite steht der gespeicherte Stand schon in window.ECHO_KAUF, Änderungen kommen über window.echoKaufStatus({...}).
// Der Kauf wird lokal gespeichert (UserDefaults) und bei jedem Start über Transaction.currentEntitlements geprüft
// (z. B. nach einer Erstattung). Ein eigener Server ist nicht nötig.
import Foundation
import StoreKit
import WebKit

@MainActor
final class Kauf: NSObject, WKScriptMessageHandler {
    static let produktID = "echovital_vollversion"
    private static let schluessel = "vollversion"

    weak var web: WKWebView?
    private var produkt: Product?
    private var meldung = ""
    private var verfuegbar = true
    private var updates: Task<Void, Never>?

    var voll: Bool {
        get { UserDefaults.standard.bool(forKey: Kauf.schluessel) }
        set { UserDefaults.standard.set(newValue, forKey: Kauf.schluessel) }
    }

    override init() {
        super.init()
        // Käufe, die außerhalb der App abgeschlossen werden (z. B. ausstehende Zahlung, Familienfreigabe, Erstattung)
        updates = Task { [weak self] in
            for await ergebnis in Transaction.updates {
                await self?.verarbeiten(ergebnis)
            }
        }
    }

    /// Skript für den Seitenstart: gespeicherter Stand, bevor die App-Logik läuft.
    var startSkript: WKUserScript {
        WKUserScript(source: "window.ECHO_KAUF=\(statusJson());", injectionTime: .atDocumentStart, forMainFrameOnly: true)
    }

    /// Beim Start: Produkt laden (Preis) und Berechtigung beim App Store prüfen.
    func starten() {
        Task {
            await produktLaden()
            await pruefen(manuell: false)
        }
    }

    nonisolated func userContentController(_ c: WKUserContentController, didReceive message: WKScriptMessage) {
        Task { @MainActor in
            let befehl = message.body as? String ?? ""
            switch befehl {
            case "kaufen": await self.kaufen()
            case "wiederherstellen": await self.wiederherstellen()
            default: self.senden()
            }
        }
    }

    private func produktLaden() async {
        if produkt != nil { return }
        do {
            produkt = try await Product.products(for: [Kauf.produktID]).first
            verfuegbar = true
        } catch {
            // offline: Preis fehlt, Kaufen versucht es erneut
        }
        senden()
    }

    private func pruefen(manuell: Bool) async {
        var hat = false
        for await ergebnis in Transaction.currentEntitlements {
            if case .verified(let t) = ergebnis, t.productID == Kauf.produktID, t.revocationDate == nil {
                hat = true
            }
        }
        voll = hat
        if manuell {
            meldung = hat ? "Die Vollversion ist wiederhergestellt."
                          : "Für diese Apple-ID wurde kein Kauf der Vollversion gefunden."
        }
        senden()
    }

    private func kaufen() async {
        meldung = ""
        await produktLaden()
        guard let p = produkt else {
            meldung = "Die Vollversion ist im App Store gerade nicht verfügbar. Bitte prüfe die Internetverbindung und versuche es später erneut."
            senden()
            return
        }
        do {
            switch try await p.purchase() {
            case .success(let ergebnis):
                await verarbeiten(ergebnis)
                if voll { meldung = "Danke! Die Vollversion ist freigeschaltet." }
            case .pending:
                meldung = "Der Kauf wartet noch auf eine Bestätigung (z. B. „Kaufanfrage“ in der Familienfreigabe). Die Vollversion wird danach freigeschaltet."
            case .userCancelled:
                meldung = ""
            @unknown default:
                meldung = ""
            }
        } catch {
            meldung = "Das hat nicht geklappt. Bitte später erneut versuchen."
        }
        senden()
    }

    private func wiederherstellen() async {
        do {
            try await AppStore.sync()
        } catch {
            // Abbruch der Anmeldung oder offline: trotzdem den lokalen Stand prüfen
        }
        await pruefen(manuell: true)
    }

    private func verarbeiten(_ ergebnis: VerificationResult<Transaction>) async {
        guard case .verified(let t) = ergebnis else { return }
        if t.productID == Kauf.produktID {
            voll = t.revocationDate == nil
        }
        await t.finish()
        senden()
    }

    private func statusJson() -> String {
        let o: [String: Any] = [
            "voll": voll,
            "preis": produkt?.displayPrice ?? "",
            "meldung": meldung,
            "verfuegbar": verfuegbar,
        ]
        guard let d = try? JSONSerialization.data(withJSONObject: o), let s = String(data: d, encoding: .utf8) else {
            return "{\"voll\":\(voll)}"
        }
        return s
    }

    /// Aktuellen Stand an die Webseite melden.
    func senden() {
        web?.evaluateJavaScript("window.echoKaufStatus&&window.echoKaufStatus(\(statusJson()))", completionHandler: nil)
    }
}
