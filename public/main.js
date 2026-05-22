import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js';
import { getFirestore, collection, getDocs } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

// Firebase initialisieren
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app); // Export db

// Web Components importieren
import './components/SofeApp.js';
import './components/SofeHeader.js';
import './components/SofeFooter.js';
import './components/SofeCourseList.js';
import './components/SofeCourseItem.js';
import './components/SofeAdminView.js';
import './components/SofeLoginView.js';

const mainContent = document.getElementById('main-content');
let adminAccessGranted = false; // Flag to track admin access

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
            if (adminAccessGranted) {
                mainContent.appendChild(document.createElement('sofe-admin-view'));
            } else {
                const loginView = document.createElement('sofe-login-view');
                mainContent.appendChild(loginView);
            }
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

    // Event Listener für den Login-Versuch
    document.addEventListener('login-attempt', (e) => {
        const { password } = e.detail;
        if (password === "admin123") { // Super secret password
            adminAccessGranted = true;
            window.location.hash = '#/admin'; // Leite zum Admin-Bereich weiter
        } else {
            const loginView = mainContent.querySelector('sofe-login-view');
            if (loginView) {
                loginView.displayError("Falsches Passwort!");
            }
        }
    });

    // Event Listener für den Logout
    document.addEventListener('logout', () => {
        adminAccessGranted = false;
        window.location.hash = '#/'; // Leite zur Startseite um
        console.log("Admin ausgeloggt.");
    });

    // Initialen Route-Aufruf
    handleRouteChange();
});
