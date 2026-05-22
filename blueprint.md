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
- **`<sofe-admin-view>` Komponente:** Eine neue Haupt-Komponente für die Admin-Ansicht wurde erstellt. Diese enthält die Kursliste sowie Verwaltungs-Buttons.
- **`<sofe-add-course-form>` Komponente:** Eine Formular-Komponente zur Eingabe und Übermittlung von neuen Kursdaten wurde erstellt.
- **Firestore-Schreibzugriff:** Die Funktion, die die Formulardaten validiert und als neues Dokument in die `activities`-Collection von Firestore schreibt, wurde implementiert.
- **Navigations-Button:** Ein Button im Header, der zur Admin-Ansicht führt, wurde hinzugefügt.

---

## 2. Nächster Plan: Passwortschutz für den Admin-Bereich

**Ziel:** Einen einfachen Passwortschutz für den Admin-Bereich hinzufügen, um unbefugten Zugriff zu verhindern.

**Schritte:**

1.  **Passwort-Prompt:** Eine einfache Passwortabfrage implementieren, wenn auf den Admin-Bereich zugegriffen wird.
2.  **Validierung:** Das eingegebene Passwort mit einem vordefinierten, sicheren Passwort vergleichen.
3.  **Zugriffskontrolle:** Den Zugriff auf den Admin-Bereich nur bei korrekter Passworteingabe gewähren.
