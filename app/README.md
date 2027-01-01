# my BRO’S DÖNER – Kunden-PWA Vorschau

Das Paket ist ein eigenständiges, installierbares PWA-Einstiegsmodul mit dem freigegebenen schwarz-goldenen App-Logo. Die Produktabbildung stammt aus der bestehenden BRO’S Website. Die Vorschau verwendet die tatsächlichen öffentlich vorhandenen Links: mybros-doner.de/#speisekarte und kunden.mybros-doner.de. Sie verbindet keine neuen Datenbanken oder internen Systeme. Bestellungen und Vorteile öffnen das vorhandene Kundenportal; die Warenkorb-Taste zeigt die Anleitung zum Warenkorb im bestehenden Bestellsystem. Keine neue Kundenanmeldung, kein neues Treueprogramm, kein neuer Bestellstatus und keine Zahlungsabwicklung wurden implementiert.

## Mac-Test
ZIP in Downloads entpacken; der Ordner heißt bros-kundenapp-preview.

    cd ~/Downloads/bros-kundenapp-preview
    bash start-mac.command

Browser: http://127.0.0.1:8090/app/. Kein Docker, kein pip und keine Anmeldung erforderlich, um den Startbildschirm zu testen. Auf dem Mac kann ein unterstützter Browser die lokale PWA installieren, sofern dessen Installationsanforderungen erfüllt sind. Für den Test auf iPhone/iPad oder anderen Geräten zunächst eine erreichbare HTTPS-Vorschau einrichten.

## Einbau
Der separate GitHub-Branch enthält nur app/ und eine Integrationsanleitung; Main und Live-Website bleiben unverändert. Später den Inhalt von app/ unter https://mybros-doner.de/app/ bereitstellen. Auf der Website kann dann ein Link zur App ergänzt werden. Der Manifest-Scope umfasst die Website auf demselben Ursprung, damit der vorhandene Konfigurator dort erreichbar bleibt. Das getrennte Kundenportal hat eine andere Origin und kann ggf. im Browser geöffnet werden. Vor Veröffentlichung müssen iOS/Android, Installation, Navigation, Warenkorb, Kundenkonto und Bestellprozess in einer Vorschau getestet werden. Live-Bestellungen nicht unbeabsichtigt auslösen.

Der Service Worker beschränkt sich auf eine feste Liste öffentlicher App-Dateien in app/. Er speichert keine Bestellungen, Kontoseiten, Zugangsdaten, Zahlungsdaten oder Rezepturdaten. Offline steht nur die zuletzt bereitgestellte öffentliche Startseite zur Verfügung; die Verbindungsanzeige informiert darüber, dass Bestellungen online erfolgen. Kein Zugriff auf BRO’S Central, Rezeptur Manager, Proxmox oder interne Dienste.
