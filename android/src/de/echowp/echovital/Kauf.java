package de.echowp.echovital;

import android.app.Activity;
import android.content.Context;
import android.content.SharedPreferences;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClient.BillingResponseCode;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.PurchasesUpdatedListener;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;

import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Vollversion als Einmalkauf über Google Play Billing (Produkt {@link #PRODUKT}, Typ „In-App-Produkt“).
 *
 * Die Webseite spricht über window.EchoKaufNative mit dieser Klasse:
 *   status()            → JSON {voll, preis, meldung, verfuegbar} (sofort, aus dem Zwischenspeicher)
 *   kaufen()            → öffnet das Kauffenster von Google Play
 *   wiederherstellen()  → fragt Google Play nach früheren Käufen
 * Änderungen meldet die App über window.echoKaufStatus({...}).
 *
 * Der Kauf wird lokal gespeichert (SharedPreferences), damit die Vollversion auch offline offen bleibt,
 * und bei jedem Start bzw. Zurückkehren in die App bei Google Play geprüft (z. B. nach einer Erstattung).
 * Ein eigener Server ist nicht nötig. Käufe werden bestätigt (acknowledge), sonst erstattet Google sie nach drei Tagen.
 */
final class Kauf implements PurchasesUpdatedListener {
    static final String PRODUKT = "echovital_vollversion";
    private static final String VOLL = "vollversion";

    private final Activity act;
    private final WebView web;
    private final SharedPreferences prefs;
    private final BillingClient client;
    private final List<Runnable> warten = new ArrayList<>();
    private volatile ProductDetails produkt;
    private volatile String meldung = "";
    private volatile boolean verfuegbar = true;
    private boolean verbindet;

    Kauf(Activity a, WebView w) {
        act = a;
        web = w;
        prefs = a.getSharedPreferences("kauf", Context.MODE_PRIVATE);
        client = BillingClient.newBuilder(a)
                .setListener(this)
                .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
                .build();
    }

    /* ---------- Brücke zur Webseite (läuft auf einem Thread des WebViews) ---------- */

    @JavascriptInterface
    public String status() {
        return statusJson();
    }

    @JavascriptInterface
    public void kaufen() {
        act.runOnUiThread(this::kaufStarten);
    }

    @JavascriptInterface
    public void wiederherstellen() {
        act.runOnUiThread(() -> pruefen(true));
    }

    /* ---------- Ablauf ---------- */

    /** Käufe bei Google Play abfragen. manuell = vom Knopf „Käufe wiederherstellen“ (dann mit Rückmeldung). */
    void pruefen(final boolean manuell) {
        verbunden(manuell, () -> {
            produktLaden(null);
            QueryPurchasesParams q = QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build();
            client.queryPurchasesAsync(q, (res, kaeufe) -> act.runOnUiThread(() -> {
                if (res.getResponseCode() != BillingResponseCode.OK) {
                    // Keine Antwort von Google Play: gespeicherten Stand behalten
                    if (manuell) fehler(res); else senden();
                    return;
                }
                boolean hat = false, offen = false;
                for (Purchase p : kaeufe) {
                    if (!p.getProducts().contains(PRODUKT)) continue;
                    if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                        hat = true;
                        bestaetigen(p);
                    } else if (p.getPurchaseState() == Purchase.PurchaseState.PENDING) {
                        offen = true;
                    }
                }
                setVoll(hat);
                if (hat) meldung = manuell ? "Die Vollversion ist wiederhergestellt." : "";
                else if (offen) meldung = "Die Zahlung ist noch nicht abgeschlossen. Die Vollversion wird freigeschaltet, sobald Google Play sie bestätigt.";
                else meldung = manuell ? "Für dieses Google-Konto wurde kein Kauf der Vollversion gefunden." : "";
                senden();
            }));
        });
    }

    private void kaufStarten() {
        meldung = "";
        verbunden(true, () -> {
            if (produkt != null) kauffenster();
            else produktLaden(() -> {
                if (produkt != null) kauffenster();
                else {
                    meldung = "Die Vollversion ist bei Google Play gerade nicht verfügbar. Bitte später erneut versuchen.";
                    senden();
                }
            });
        });
    }

    private void kauffenster() {
        BillingFlowParams.ProductDetailsParams.Builder pd = BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(produkt);
        List<ProductDetails.OneTimePurchaseOfferDetails> angebote = produkt.getOneTimePurchaseOfferDetailsList();
        if (angebote != null && !angebote.isEmpty()) pd.setOfferToken(angebote.get(0).getOfferToken());
        BillingFlowParams p = BillingFlowParams.newBuilder().setProductDetailsParamsList(Collections.singletonList(pd.build())).build();
        BillingResult r = client.launchBillingFlow(act, p);
        if (r.getResponseCode() == BillingResponseCode.ITEM_ALREADY_OWNED) pruefen(true);
        else if (r.getResponseCode() != BillingResponseCode.OK) fehler(r);
    }

    /** Ergebnis des Kauffensters (und Käufe, die außerhalb der App abgeschlossen wurden). */
    @Override
    public void onPurchasesUpdated(BillingResult res, List<Purchase> kaeufe) {
        act.runOnUiThread(() -> {
            int c = res.getResponseCode();
            if (c == BillingResponseCode.OK && kaeufe != null) {
                for (Purchase p : kaeufe) {
                    if (!p.getProducts().contains(PRODUKT)) continue;
                    if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                        setVoll(true);
                        bestaetigen(p);
                        meldung = "Danke! Die Vollversion ist freigeschaltet.";
                    } else if (p.getPurchaseState() == Purchase.PurchaseState.PENDING) {
                        meldung = "Die Zahlung ist noch nicht abgeschlossen. Die Vollversion wird freigeschaltet, sobald Google Play sie bestätigt.";
                    }
                }
                senden();
            } else if (c == BillingResponseCode.USER_CANCELED) {
                meldung = "";
                senden();
            } else if (c == BillingResponseCode.ITEM_ALREADY_OWNED) {
                pruefen(true);
            } else {
                fehler(res);
            }
        });
    }

    private void bestaetigen(Purchase p) {
        if (p.isAcknowledged()) return;
        AcknowledgePurchaseParams a = AcknowledgePurchaseParams.newBuilder().setPurchaseToken(p.getPurchaseToken()).build();
        // Schlägt das fehl, wiederholt pruefen() es beim nächsten Start.
        client.acknowledgePurchase(a, res -> { });
    }

    private void produktLaden(final Runnable danach) {
        if (produkt != null) {
            if (danach != null) danach.run();
            return;
        }
        QueryProductDetailsParams q = QueryProductDetailsParams.newBuilder()
                .setProductList(Collections.singletonList(QueryProductDetailsParams.Product.newBuilder()
                        .setProductId(PRODUKT).setProductType(BillingClient.ProductType.INAPP).build()))
                .build();
        client.queryProductDetailsAsync(q, (res, ergebnis) -> act.runOnUiThread(() -> {
            if (res.getResponseCode() == BillingResponseCode.OK && ergebnis != null && !ergebnis.getProductDetailsList().isEmpty()) {
                produkt = ergebnis.getProductDetailsList().get(0);
                senden();
            }
            if (danach != null) danach.run();
        }));
    }

    /** Mit Google Play verbinden (falls nötig) und dann r ausführen. */
    private void verbunden(final boolean manuell, final Runnable r) {
        if (client.isReady()) {
            r.run();
            return;
        }
        warten.add(r);
        if (verbindet) return;
        verbindet = true;
        client.startConnection(new BillingClientStateListener() {
            @Override
            public void onBillingSetupFinished(final BillingResult res) {
                act.runOnUiThread(() -> {
                    verbindet = false;
                    List<Runnable> l = new ArrayList<>(warten);
                    warten.clear();
                    if (res.getResponseCode() == BillingResponseCode.OK) {
                        verfuegbar = true;
                        for (Runnable x : l) x.run();
                    } else if (manuell) {
                        fehler(res);
                    } else {
                        // Automatische Prüfung beim Start: still bleiben, gespeicherten Stand behalten
                        if (res.getResponseCode() == BillingResponseCode.BILLING_UNAVAILABLE) verfuegbar = false;
                        senden();
                    }
                });
            }

            @Override
            public void onBillingServiceDisconnected() {
                act.runOnUiThread(() -> verbindet = false);
            }
        });
    }

    void beenden() {
        client.endConnection();
    }

    /* ---------- Hilfen ---------- */

    private void fehler(BillingResult r) {
        switch (r.getResponseCode()) {
            case BillingResponseCode.USER_CANCELED:
                meldung = "";
                break;
            case BillingResponseCode.BILLING_UNAVAILABLE:
                meldung = "Käufe sind auf diesem Gerät gerade nicht möglich. Ist Google Play installiert und ein Google-Konto angemeldet?";
                break;
            case BillingResponseCode.SERVICE_UNAVAILABLE:
            case BillingResponseCode.SERVICE_DISCONNECTED:
            case BillingResponseCode.NETWORK_ERROR:
                meldung = "Keine Verbindung zu Google Play. Bitte prüfe die Internetverbindung und versuche es erneut.";
                break;
            case BillingResponseCode.ITEM_UNAVAILABLE:
            case BillingResponseCode.DEVELOPER_ERROR:
                meldung = "Die Vollversion ist bei Google Play gerade nicht verfügbar. Bitte später erneut versuchen.";
                break;
            default:
                meldung = "Das hat nicht geklappt (Google Play meldet Fehler " + r.getResponseCode() + "). Bitte später erneut versuchen.";
        }
        senden();
    }

    private boolean istVoll() {
        return prefs.getBoolean(VOLL, false);
    }

    private void setVoll(boolean v) {
        if (v != istVoll()) prefs.edit().putBoolean(VOLL, v).apply();
    }

    private String preis() {
        ProductDetails p = produkt;
        if (p == null) return "";
        ProductDetails.OneTimePurchaseOfferDetails o = p.getOneTimePurchaseOfferDetails();
        return o != null ? o.getFormattedPrice() : "";
    }

    private String statusJson() {
        try {
            JSONObject o = new JSONObject();
            o.put("voll", istVoll());
            o.put("preis", preis());
            o.put("meldung", meldung);
            o.put("verfuegbar", verfuegbar);
            return o.toString();
        } catch (Exception e) {
            return "{\"voll\":" + istVoll() + "}";
        }
    }

    /** Aktuellen Stand an die Webseite melden. */
    void senden() {
        final String js = "window.echoKaufStatus&&window.echoKaufStatus(" + statusJson() + ")";
        act.runOnUiThread(() -> web.evaluateJavascript(js, null));
    }
}
