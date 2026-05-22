import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js';
import { getFirestore, collection, getDocs } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

// Firebase initialisieren
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Web Components importieren
import './components/SofeApp.js';
import './components/SofeHeader.js';
import './components/SofeFooter.js';
import './components/SofeCourseList.js';
import './components/SofeCourseItem.js';
import './components/SofeAdminView.js'; // Admin-Ansicht importieren

const mainContent = document.getElementById('main-content');

// Funktion zum Abrufen und Anzeigen der Kurse
async function fetchAndDisplayCourses(container) {
    try {
        const querySnapshot = await getDocs(collection(db, "activities"));
        const courses = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        const courseListElement = document.createElement('sofe-course-list');
        courseListElement.setCourses(courses);
        container.innerHTML = ''; // Container leeren
        container.appendChild(courseListElement);

    } catch (error) {
        console.error("Error fetching courses: ", error);
        container.innerHTML = '<p>Fehler beim Laden der Kurse.</p>';
    }
}

// Router-Logik
function handleRouteChange() {
    const hash = window.location.hash || '#/';
    if (!mainContent) return;

    mainContent.innerHTML = ''; // Inhalt vor dem Routenwechsel leeren

    switch (hash) {
        case '#/':
            fetchAndDisplayCourses(mainContent);
            break;
        case '#/admin':
            mainContent.appendChild(document.createElement('sofe-admin-view'));
            break;
        default:
            mainContent.innerHTML = '<p>Seite nicht gefunden.</p>';
    }
}

// App-Logik
document.addEventListener('DOMContentLoaded', () => {
    console.log("Sommerferienprogramm App gestartet.");

    // Event Listener für Hash-Änderungen
    window.addEventListener('hashchange', handleRouteChange);

    // Initialen Route-Aufruf
    handleRouteChange();
});
