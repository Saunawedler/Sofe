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

---

## 2. Aktueller Plan: Admin-Bereich zur Kursverwaltung

**Ziel:** Einen passwortgeschützten Admin-Bereich schaffen, um Kursangebote einfach zu verwalten (hinzufügen, bearbeiten, löschen).

**Schritte:**

1.  **Client-seitiges Routing:** Eine einfache Routing-Logik implementieren, um zwischen der öffentlichen Ansicht und dem Admin-Bereich (`/#/admin`) zu wechseln.
2.  **`<sofe-admin-view>` Komponente:** Eine neue Haupt-Komponente für die Admin-Ansicht erstellen. Diese wird die bestehende Kursliste sowie neue Verwaltungs-Buttons enthalten.
3.  **`<sofe-add-course-form>` Komponente:** Eine Formular-Komponente zur Eingabe und Übermittlung von neuen Kursdaten.
4.  **Firestore-Schreibzugriff:** Implementierung der Funktion, die die Formulardaten validiert und als neues Dokument in die `activities`-Collection von Firestore schreibt.
5.  **Navigations-Button:** Einen Button im Header hinzufügen, der zur Admin-Ansicht führt.
6.  **(Optional, Nächster Schritt):** Einen einfachen Passwortschutz für den Admin-Bereich hinzufügen.
