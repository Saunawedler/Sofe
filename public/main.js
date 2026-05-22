import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js';
import { getFirestore, collection, getDocs, onSnapshot } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

import './components/SofeApp.js';
import './components/SofeHeader.js';
import './components/SofeFooter.js';
import './components/SofeCourseList.js';
import './components/SofeCourseItem.js';
import './components/SofeAdminView.js';
import './components/SofeLoginView.js';

const mainContent = document.getElementById('main-content');
let adminAccessGranted = false;
let coursesCache = [];
let unsubscribe = null; // To hold the listener

function setupFirestoreListener() {
    if (unsubscribe) {
        unsubscribe(); // Detach old listener
    }
    unsubscribe = onSnapshot(collection(db, "activities"), (querySnapshot) => {
        coursesCache = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        const courseListElement = document.querySelector('sofe-course-list');
        const adminView = document.querySelector('sofe-admin-view');

        if (courseListElement) {
            courseListElement.setCourses(coursesCache);
        }
        if (adminView) {
            const adminCourseList = adminView.shadowRoot.querySelector('sofe-course-list');
            if (adminCourseList) {
                adminCourseList.setCourses(coursesCache);
            }
        }
    }, (error) => {
        console.error("Error with real-time listener: ", error);
    });
}

function renderCourseList(container) {
    let courseListElement = container.querySelector('sofe-course-list');
    if (!courseListElement) {
        courseListElement = document.createElement('sofe-course-list');
        container.innerHTML = '';
        container.appendChild(courseListElement);
    }
    if (adminAccessGranted) {
        courseListElement.setAttribute('is-admin', '');
    } else {
        courseListElement.removeAttribute('is-admin');
    }
    courseListElement.setCourses(coursesCache);
}

function handleRouteChange() {
    const hash = window.location.hash || '#/';
    if (!mainContent) return;

    switch (hash) {
        case '#/':
            renderCourseList(mainContent);
            break;
        case '#/admin':
            if (adminAccessGranted) {
                if (!mainContent.querySelector('sofe-admin-view')) {
                    mainContent.innerHTML = '';
                    mainContent.appendChild(document.createElement('sofe-admin-view'));
                }
            } else {
                if (!mainContent.querySelector('sofe-login-view')) {
                    mainContent.innerHTML = '';
                    mainContent.appendChild(document.createElement('sofe-login-view'));
                }
            }
            break;
        default:
            mainContent.innerHTML = '<p>Seite nicht gefunden.</p>';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    console.log("Sommerferienprogramm App gestartet.");

    setupFirestoreListener();

    window.addEventListener('hashchange', handleRouteChange);

    document.addEventListener('login-attempt', (e) => {
        if (e.detail.password === "admin123") {
            adminAccessGranted = true;
            if (window.location.hash !== '#/admin') {
                window.location.hash = '#/admin';
            } else {
                handleRouteChange();
            }
        } else {
            const loginView = mainContent.querySelector('sofe-login-view');
            loginView?.displayError("Falsches Passwort!");
        }
    });

    document.addEventListener('logout', () => {
        adminAccessGranted = false;
        window.location.hash = '#/';
    });

    document.addEventListener('course-added', () => {
        // No longer needed to manually refresh, onSnapshot handles it.
    });

    handleRouteChange();
});