# Anwendungs-Blueprint: Sommerferienprogramm

Dieses Dokument dient als technische Blaupause und Planungsübersicht für die Entwicklung der Sommerferienprogramm-Anwendung.

---

## 1. Implementierte Features

**Version 0.1: Grundstruktur und Design-System**
- **Basis-HTML (`index.html`):** Grundlegende HTML5-Struktur.
- **Web Components:** Einsatz von Web Components zur Erstellung modularer und wiederverwendbarer UI-Elemente.
- **Modernes CSS:** Verwendung von Baseline-Features wie `:has()`, Container Queries (`@container`), Cascade Layers (`@layer`) und CSS-Variablen für ein flexibles und wartbares Design.
- **Design-System (`theme.js`):** Definition von globalen Stil-Variablen (Farben, Schriftarten, Abstände), um ein konsistentes Erscheinungsbild zu gewährleisten.

**Version 0.2: Firebase-Integration**
- **Firebase-Setup:** Initialisierung von Firebase (Firestore-Datenbank) im Projekt.
- **Konfigurations-Handling:** Die Firebase-Konfigurationsdaten werden sicher in `firebase-config.js` verwaltet.
- **Haupt-Komponente (`<sofe-app>`):** Die zentrale Komponente, die das Routing und die Anzeige der verschiedenen Ansichten (öffentlich vs. Admin) steuert.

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

**Version 0.5: Authentifizierung**
- **Login-Ansicht (`<sofe-login-view>`):** Eine einfache Oberfläche für die Benutzeranmeldung wurde erstellt.
- **Firebase Auth:** Die Firebase-Authentifizierung wurde integriert, um den Zugriff auf den Admin-Bereich zu schützen.
- **Sitzungsmanagement:** Der Anmeldestatus wird überprüft und der Benutzer bei Bedarf zum Login weitergeleitet.

**Version 0.6: Visuelle und funktionale Verbesserungen**
- **Header und Footer:** Die Komponenten `<sofe-header>` und `<sofe-footer>` wurden hinzugefügt, um eine konsistente Navigation und einen einheitlichen Abschluss der Seite zu gewährleisten.
- **Dynamische Buttons:** Die Sichtbarkeit der Login- und Logout-Buttons wird je nach Anmeldestatus des Benutzers gesteuert.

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

**Version 0.9: Kursdetails ansehen und bearbeiten**

- **Ziel:** Administratoren die Möglichkeit geben, die vollständigen Details eines Kurses einzusehen und direkt zu bearbeiten.

- **Schritte:**
  1.  **"Bearbeiten"-Button:** Ein "Bearbeiten"-Button wird zur `<sofe-course-item>`-Komponente hinzugefügt. Er ist nur im Admin-Modus sichtbar.
  2.  **Event auslösen:** Beim Klick auf den Button wird ein `edit-course-requested`-Event mit der ID des Kurses ausgelöst.
  3.  **Bearbeitungs-Modal erstellen (`<sofe-edit-course-modal>`):**
      - Eine neue Komponente wird erstellt, die ein modales Fenster anzeigt.
      - Das Modal enthält ein Formular, das dem zum Hinzufügen von Kursen ähnelt, aber mit den Daten des ausgewählten Kurses vorausgefüllt ist.
  4.  **Daten in Modal laden:** Die `<sofe-admin-view>` fängt das Event ab, lädt die vollständigen Kursdaten aus Firestore und übergibt sie an das Modal.
  5.  **Änderungen speichern:**
      - Ein "Speichern"-Button im Modal aktualisiert das entsprechende Dokument in Firestore mit den neuen Daten.
      - Nach erfolgreicher Aktualisierung wird ein `course-updated`-Event ausgelöst.
  6.  **Ansicht aktualisieren:** Die `<sofe-admin-view>` fängt das `course-updated`-Event, schließt das Modal und weist die Kursliste an, sich neu zu laden, um die Änderungen sofort anzuzeigen.
