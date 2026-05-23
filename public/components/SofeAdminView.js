import { getFirestore, doc, getDoc } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js';
import { db } from '../main.js';
import { themeStyles } from '../theme.js';
import './SofeAddCourseForm.js';
import './SofeCourseList.js';
import './SofeEditCourseModal.js'; // Modal importieren

class SofeAdminView extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      ${themeStyles}
      <style>
        :host {
            display: block;
            padding: 2rem;
        }
        .container {
            background-color: var(--surface-color);
            padding: 2rem;
            border-radius: var(--border-radius);
            box-shadow: var(--box-shadow-lifted);
            max-width: 800px;
            margin: 0 auto;
            position: relative;
        }
        h2 {
            color: var(--primary-color);
            margin-bottom: 1.5rem;
            font-size: 2rem;
            text-align: center;
            border-bottom: 2px solid var(--primary-color);
            padding-bottom: 0.5rem;
        }
        #logout-button {
            position: absolute;
            top: 1rem;
            right: 1rem;
            padding: 0.5rem 1rem;
            background-color: var(--error-color);
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            z-index: 1001;
        }
        #logout-button:hover {
            background-color: #c82333;
        }
        hr {
          border: none;
          border-top: 1px solid var(--border-color);
          margin: 3rem 0;
        }
        h3 {
            color: var(--text-color);
            margin-bottom: 1.5rem;
            font-size: 1.6rem;
        }
        #modal-container {
            display: none; /* Standardmäßig ausblenden */
        }
        #modal-container.visible {
            display: block;
        }
      </style>
      <div class="container">
        <button id="logout-button">Logout</button>
        <h2>Admin-Bereich</h2>
        <sofe-add-course-form></sofe-add-course-form>
        <hr>
        <h3>Aktuelle Kurse</h3>
        <sofe-course-list id="course-list" is-admin></sofe-course-list>
      </div>
      
      <div id="modal-container">
          <sofe-edit-course-modal></sofe-edit-course-modal>
      </div>
    `;
  }

  connectedCallback() {
      this.shadowRoot.getElementById('logout-button').addEventListener('click', () => {
          this.dispatchEvent(new CustomEvent('logout', { bubbles: true, composed: true }));
      });

      const courseList = this.shadowRoot.querySelector('#course-list');
      const modalContainer = this.shadowRoot.querySelector('#modal-container');
      const editModal = this.shadowRoot.querySelector('sofe-edit-course-modal');

      // Event-Listener für das Bearbeiten eines Kurses
      this.addEventListener('edit-course-requested', async (e) => {
          const courseId = e.detail.courseId;
          const courseRef = doc(db, 'activities', courseId);
          const docSnap = await getDoc(courseRef);

          if (docSnap.exists()) {
              editModal.course = { id: docSnap.id, ...docSnap.data() };
              modalContainer.classList.add('visible');
          } else {
              console.error("Kein Kurs mit dieser ID gefunden:", courseId);
          }
      });

      // Event-Listener zum Schließen des Modals
      editModal.addEventListener('close', () => {
          modalContainer.classList.remove('visible');
      });

      // Event-Listener für die Aktualisierung eines Kurses
      editModal.addEventListener('course-updated', () => {
          modalContainer.classList.remove('visible');
          courseList.loadCourses(); 
      });

      // Event-Listener für das Hinzufügen eines Kurses
      this.shadowRoot.querySelector('sofe-add-course-form').addEventListener('course-added', () => {
          courseList.loadCourses();
      });
  }
}

customElements.define('sofe-admin-view', SofeAdminView);
