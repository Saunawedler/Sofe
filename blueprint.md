# Blueprint: Sommerferienprogramm Verwaltungs-App

## 1. Übersicht & Bisherige Entwicklung

**Zweck:** Eine moderne, intuitive Webanwendung zur Verwaltung und Präsentation von Aktivitäten für ein Sommerferienprogramm.

**Technologie-Stack:**
- **Frontend:** Framework-lose Web Components (HTML, CSS, JavaScript)
- **Backend:** Google Firebase (Firestore, Hosting)

---

### Bisher implementiert

**Version 0.1: Projekt-Setup & Firebase**
- Firebase-Projekt (`sofe-ferienprogramm`) mit Hosting und Firestore initialisiert.
- Firebase SDKs in die App integriert und konfiguriert.

**Version 0.2: UI-Grundstruktur mit Web Components**
- **`<sofe-app>`:** Hauptkomponente als Anwendungs-Container.
- **`<sofe-header>` & `<sofe-footer>`:** Komponenten für Kopf- und Fußzeile.
- **Grundlegendes Design:** Modernes Dark-Theme, responsive Layouts und Typografie.

**Version 0.3: Anzeige der Kursangebote**
- **`<sofe-course-list>`:** Zeigt eine Liste von Kursen an.
- **`<sofe-course-item>`:** Stellt einen einzelnen Kurs dar.
- **Firestore-Anbindung:** Die Kursdaten werden aus der `activities`-Collection in Firestore geladen und angezeigt.
- **Seed-Skript:** Beispieldaten wurden zur Demonstration in die Datenbank geladen.

**Version 0.4: Admin-Bereich zur Kursverwaltung**
- **Client-seitiges Routing:** Eine einfache Routing-Logik implementiert, um zwischen der öffentlichen Ansicht und dem Admin-Bereich (`/#/admin`) zu wechseln.
- **`<sofe-admin-view>` Komponente:** Eine neue Haupt-Komponente für die Admin-Ansicht wurde erstellt.
- **`<sofe-add-course-form>` Komponente:** Eine Formular-Komponente zur Eingabe und Übermittlung von neuen Kursdaten wurde erstellt.
- **Firestore-Schreibzugriff:** Die Funktion, die die Formulardaten validiert und als neues Dokument in die `activities`-Collection von Firestore schreibt, wurde implementiert.

**Version 0.5: Passwortschutz für den Admin-Bereich**
- **`<sofe-login-view>` Komponente:** Eine neue Web Component wurde erstellt, um eine benutzerfreundliche Anmeldemaske bereitzustellen.
- **Verbesserte Routing-Logik:** Die `handleRouteChange`-Funktion in `main.js` wurde angepasst, um die Login-Ansicht zu verwenden.
- **Event-basierte Authentifizierung:** Ein `login-attempt`-Event wird für die Authentifizierung verwendet.

**Version 0.6: Logout-Funktionalität**
- **Logout-Button:** Ein "Logout"-Button wurde zur `<sofe-admin-view>` hinzugefügt.
- **Event-Handling:** Ein `logout`-Event wird ausgelöst. Ein Listener in `main.js` setzt den Zugriffsstatus zurück und leitet den Benutzer zur Startseite weiter.
- **Bugfix (UI):** Die `z-index` des Logout-Buttons wurde erhöht, um sicherzustellen, dass er nicht von der Kopfzeile verdeckt wird.

**Version 0.7: Feedback und Automatische Aktualisierung im Admin-Bereich**
- **Integriertes Feedback:** Das Formular zum Hinzufügen von Kursen (`<sofe-add-course-form>`) zeigt nun eine Erfolgs- oder Fehlermeldung nach dem Absenden an.
- **Automatische Aktualisierung:** Die Admin-Ansicht (`<sofe-admin-view>`) lauscht auf das `course-added`-Event und lädt die Kursliste automatisch neu, sodass neue Kurse sofort sichtbar sind.

**Version 0.8: Kurse löschen**
- **Löschen-Button:** In der `<sofe-course-item>`-Komponente wurde ein "Löschen"-Button hinzugefügt, der nur für Admins sichtbar ist.
- **Firestore-Anbindung:** Beim Klick auf den Button wird das entsprechende Dokument aus Firestore gelöscht.
- **UI-Aktualisierung:** Die Kursliste wird nach dem Löschen sofort aktualisiert.
- **Sicherheitsabfrage:** Eine Bestätigungsabfrage verhindert versehentliches Löschen.

---

## 2. Nächster Plan

Die grundlegende Verwaltungsfunktionalität ist nun implementiert. Was möchten Sie als Nächstes tun? Hier sind einige Vorschläge:

*   **Kurse bearbeiten:** Eine Funktion hinzufügen, um bestehende Kurse zu bearbeiten.
*   **Detailansicht:** Eine eigene Seite für jeden Kurs, auf der mehr Details angezeigt werden.
*   **Benutzer-Feedback:** Bewertungen oder Kommentare zu den Kursen ermöglichen.
*   **Design-Verbesserungen:** Weitere Verfeinerungen am visuellen Design vornehmen.