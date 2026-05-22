import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js';
import { getFirestore, collection, addDoc } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js';
import { firebaseConfig } from '../firebase-config.js';

const app = initializeApp(firebaseConfig, 'secondary'); // Use a different app name to avoid conflicts
const db = getFirestore(app);

class SofeAddCourseForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        form {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            max-width: 500px;
            margin-top: 2rem;
        }
        input, textarea {
            padding: 0.8rem;
            border: 1px solid #ccc;
            border-radius: 4px;
            font-size: 1rem;
            background-color: #fff;
            color: #333;
        }
        button {
            padding: 1rem;
            background-color: var(--primary-color);
            color: white;
            border: none;
            border-radius: 4px;
            font-size: 1.1rem;
            cursor: pointer;
            transition: background-color 0.3s;
        }
        button:hover {
            background-color: #0056b3;
        }
        #feedback {
          margin-top: 1rem;
          color: var(--primary-color);
        }
      </style>
      <form id="add-course-form">
        <h3>Neuen Kurs hinzufügen</h3>
        <input type="text" id="title" placeholder="Kurstitel" required>
        <textarea id="description" placeholder="Kursbeschreibung" rows="4" required></textarea>
        <input type="datetime-local" id="date" required>
        <button type="submit">Kurs hinzufügen</button>
        <div id="feedback"></div>
      </form>
    `;
  }

  connectedCallback() {
    const form = this.shadowRoot.querySelector('#add-course-form');
    const feedbackDiv = this.shadowRoot.querySelector('#feedback');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const title = this.shadowRoot.querySelector('#title').value;
      const description = this.shadowRoot.querySelector('#description').value;
      const date = this.shadowRoot.querySelector('#date').value;

      if (!title || !description || !date) {
        feedbackDiv.textContent = 'Bitte füllen Sie alle Felder aus.';
        return;
      }

      try {
        await addDoc(collection(db, 'activities'), {
          title: title,
          description: description,
          date: date,
        });

        feedbackDiv.textContent = 'Kurs erfolgreich hinzugefügt!';
        form.reset();

        // Clear feedback after 3 seconds
        setTimeout(() => {
          feedbackDiv.textContent = '';
        }, 3000);

        // Optional: Dispatch an event to notify that a course has been added
        this.dispatchEvent(new CustomEvent('course-added', { bubbles: true, composed: true }));

      } catch (error) {
        console.error("Fehler beim Hinzufügen des Kurses: ", error);
        feedbackDiv.textContent = 'Fehler beim Speichern. Bitte versuchen Sie es erneut.';
      }
    });
  }
}

customElements.define('sofe-add-course-form', SofeAddCourseForm);
