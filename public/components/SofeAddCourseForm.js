import { getFirestore, collection, addDoc } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js';
import { db } from '../main.js'; // Import the shared db instance
import { themeStyles } from '../theme.js';

class SofeAddCourseForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      ${themeStyles}
      <style>
        form {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        input, textarea {
            padding: 0.8rem;
            border: 1px solid var(--border-color);
            border-radius: 8px;
            font-size: 1rem;
            background-color: var(--surface-color);
            color: var(--text-color);
        }
        button {
            padding: 1rem;
            background-color: var(--primary-color);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 1.1rem;
            cursor: pointer;
            transition: background-color 0.3s;
        }
        button:hover {
            background-color: var(--primary-color-hover);
        }
        #feedback {
          margin-top: 1rem;
          color: var(--primary-color);
        }
        .input-group {
          display: flex;
          gap: 1rem;
        }
        .input-group input {
          width: 100%;
        }
        #items-to-bring-container .input-group {
          margin-bottom: 0.5rem;
        }
        #items-to-bring-container .input-group:last-child {
          margin-bottom: 0;
        }
        #add-item-to-bring {
            background-color: var(--secondary-color);
        }
        #add-item-to-bring:hover {
            background-color: var(--secondary-color-hover);
        }
        h3 {
            color: var(--text-color);
        }
      </style>
      <form id="add-course-form">
        <h3>Neuen Kurs hinzufügen</h3>
        <input type="text" id="organizer" placeholder="Name des Veranstalters" required>
        <input type="date" id="date" required>
        <div class="input-group">
          <input type="time" id="time-from" required>
          <input type="time" id="time-to" required>
        </div>
        <input type="text" id="additional-dates" placeholder="Weitere Termine">
        <input type="text" id="title" placeholder="Überschrift des Angebots" required>
        <textarea id="summary" placeholder="Kurzzusammenfassung des Angebots" rows="3" required></textarea>
        <textarea id="description" placeholder="Ausführliche Beschreibung (Optional)" rows="5"></textarea>
        <div class="input-group">
          <input type="number" id="min-participants" placeholder="Min. Teilnehmer" required>
          <input type="number" id="max-participants" placeholder="Max. Teilnehmer" required>
        </div>
        <div class="input-group">
          <input type="number" id="age-from" placeholder="Alter von" required>
          <input type="number" id="age-to" placeholder="Alter bis" required>
        </div>
        <input type="text" id="location" placeholder="Ort">
        <input type="text" id="meeting-point" placeholder="Treffpunkt" required>
        <input type="number" id="cost" placeholder="Kosten" required>
        <div id="items-to-bring-container">
          <label>Was muss mitgebracht werden? (Optional)</label>
          <div class="input-group">
            <input type="text" class="item-to-bring" placeholder="z.B. Feste Schuhe">
          </div>
        </div>
        <button type="button" id="add-item-to-bring">+</button>
        <button type="submit">Kurs hinzufügen</button>
        <div id="feedback"></div>
      </form>
    `;
  }

  connectedCallback() {
    const form = this.shadowRoot.querySelector('#add-course-form');
    const feedbackDiv = this.shadowRoot.querySelector('#feedback');
    const addItemButton = this.shadowRoot.querySelector('#add-item-to-bring');
    const itemsToBringContainer = this.shadowRoot.querySelector('#items-to-bring-container');

    addItemButton.addEventListener('click', () => {
      const newInputGroup = document.createElement('div');
      newInputGroup.classList.add('input-group');
      newInputGroup.innerHTML = `<input type="text" class="item-to-bring" placeholder="Weiterer Gegenstand">`;
      itemsToBringContainer.appendChild(newInputGroup);
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const itemsToBring = [...this.shadowRoot.querySelectorAll('.item-to-bring')]
        .map(input => input.value.trim())
        .filter(item => item);

      const courseData = {
        organizer: this.shadowRoot.querySelector('#organizer').value,
        date: this.shadowRoot.querySelector('#date').value,
        time: {
          from: this.shadowRoot.querySelector('#time-from').value,
          to: this.shadowRoot.querySelector('#time-to').value,
        },
        additionalDates: this.shadowRoot.querySelector('#additional-dates').value,
        title: this.shadowRoot.querySelector('#title').value,
        summary: this.shadowRoot.querySelector('#summary').value,
        description: this.shadowRoot.querySelector('#description').value,
        participants: {
          min: this.shadowRoot.querySelector('#min-participants').value,
          max: this.shadowRoot.querySelector('#max-participants').value,
        },
        age: {
          from: this.shadowRoot.querySelector('#age-from').value,
          to: this.shadowRoot.querySelector('#age-to').value,
        },
        location: this.shadowRoot.querySelector('#location').value,
        meetingPoint: this.shadowRoot.querySelector('#meeting-point').value,
        cost: this.shadowRoot.querySelector('#cost').value,
        itemsToBring: itemsToBring,
      };

      try {
        await addDoc(collection(db, 'activities'), courseData);

        feedbackDiv.textContent = 'Kurs erfolgreich hinzugefügt!';
        form.reset();
        // Reset dynamic fields
        const dynamicInputs = this.shadowRoot.querySelectorAll('#items-to-bring-container .input-group:not(:first-child)');
        dynamicInputs.forEach(input => input.remove());


        setTimeout(() => {
          feedbackDiv.textContent = '';
        }, 3000);

        this.dispatchEvent(new CustomEvent('course-added', { bubbles: true, composed: true }));

      } catch (error) {
        console.error("Fehler beim Hinzufügen des Kurses: ", error);
        feedbackDiv.textContent = 'Fehler beim Speichern. Bitte versuchen Sie es erneut.';
      }
    });
  }
}

customElements.define('sofe-add-course-form', SofeAddCourseForm);
