
import './SofeAddCourseForm.js';
import './SofeCourseList.js';
import { db } from '../main.js';
import { collection, getDocs } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js';

class SofeAdminView extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
            display: block;
            padding: 2rem;
            background-color: #f0f2f5;
        }
        .container {
            background-color: #ffffff;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
            max-width: 800px;
            margin: 0 auto;
            position: relative;
        }
        h2 {
            color: var(--primary-color, #333);
            margin-bottom: 1.5rem;
            font-size: 2rem;
            text-align: center;
            border-bottom: 2px solid var(--primary-color, #333);
            padding-bottom: 0.5rem;
        }
        #logout-button {
            position: absolute;
            top: 1rem;
            right: 1rem;
            padding: 0.5rem 1rem;
            background-color: var(--color-error, #dc3545);
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            z-index: 1001; /* Ensure it's above the sticky header */
        }
        #logout-button:hover {
            background-color: #c82333;
        }
      </style>
      <div class="container">
        <button id="logout-button">Logout</button>
        <h2>Admin-Bereich</h2>
        <sofe-add-course-form></sofe-add-course-form>
        <hr style="margin: 2rem 0;">
        <h3>Aktuelle Kurse</h3>
        <sofe-course-list is-admin></sofe-course-list>
      </div>
    `;
  }

  async fetchAndDisplayCourses() {
      try {
          const querySnapshot = await getDocs(collection(db, "activities"));
          const courses = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          const courseListElement = this.shadowRoot.querySelector('sofe-course-list');
          courseListElement.setCourses(courses);
      } catch (error) {
          console.error("Error fetching courses: ", error);
      }
  }

  connectedCallback() {
      this.shadowRoot.getElementById('logout-button').addEventListener('click', () => {
          this.dispatchEvent(new CustomEvent('logout', { bubbles: true, composed: true }));
      });

      this.addEventListener('course-added', () => {
          this.fetchAndDisplayCourses();
      });

      this.fetchAndDisplayCourses();
  }
}

customElements.define('sofe-admin-view', SofeAdminView);
