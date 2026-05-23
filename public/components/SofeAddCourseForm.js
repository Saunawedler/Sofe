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
            gap: 1.2rem;
        }
        label {
            font-weight: bold;
            color: var(--text-color);
            margin-bottom: -0.8rem; /* Problematic general style */
        }
        input, textarea, select {
            padding: 0.8rem;
            border: 1px solid var(--border-color);
            border-radius: 8px;
            font-size: 1rem;
            background-color: var(--surface-color);
            color: var(--text-color);
            width: 100%;
            box-sizing: border-box;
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
          align-items: center;
        }
        /* Correctly align items in the groups with buttons */
        .input-group.space-between {
            justify-content: space-between;
        }
        /* Override the negative margin for labels inside any input group */
        .input-group label {
            margin-bottom: 0;
        }
        .input-group input, .input-group select {
          width: 100%;
        }
        .dynamic-item-container .input-group {
          margin-bottom: 0.5rem;
        }
        .add-btn {
            background-color: var(--secondary-color);
            padding: 0.5rem 1rem;
            width: fit-content;
        }
        .add-btn:hover {
            background-color: var(--secondary-color-hover);
        }
        h3 {
            color: var(--text-color);
        }
        #custom-location {
            display: none;
            margin-top: 0.5rem;
        }
      </style>
      <form id="add-item-form">
        <h3>Neuen Programmpunkt hinzufügen</h3>

        <label for="organizer">Name des Veranstalters</label>
        <input type="text" id="organizer" required>

        <label for="title">Überschrift des Angebots</label>
        <input type="text" id="title" required>
        
        <label for="summary">Kurzzusammenfassung</label>
        <textarea id="summary" rows="3" required></textarea>

        <label for="description">Ausführliche Beschreibung (Optional)</label>
        <textarea id="description" rows="5"></textarea>

        <label>Datum und Uhrzeit</label>
        <div class="input-group">
          <input type="date" id="date" required>
          <input type="time" id="time-from" required>
          <span>bis</span>
          <input type="time" id="time-to" required>
        </div>

        <div class="input-group space-between">
            <label>Weitere Termine (Optional)</label>
            <button type="button" id="add-additional-date" class="add-btn">+</button>
        </div>
        <div id="additional-dates-container" class="dynamic-item-container">
        </div>

        <label for="location">Ort</label>
        <select id="location">
          <option>Schwalldorf</option>
          <option>Obernau</option>
          <option>Bieringen</option>
          <option>Bad Niedernau</option>
          <option value="anderer">Anderer Ort</option>
        </select>
        <input type="text" id="custom-location" placeholder="Bitte anderen Ort angeben">

        <label for="meeting-point">Treffpunkt</label>
        <input type="text" id="meeting-point" required>

        <div class="input-group">
          <div>
            <label for="min-participants">Min. Teilnehmer</label>
            <input type="number" id="min-participants" required>
          </div>
          <div>
            <label for="max-participants">Max. Teilnehmer</label>
            <input type="number" id="max-participants" required>
          </div>
        </div>

        <div class="input-group">
          <div>
            <label for="age-from">Alter von</label>
            <input type="number" id="age-from" required>
          </div>
          <div>
            <label for="age-to">Alter bis</label>
            <input type="number" id="age-to" required>
          </div>
        </div>

        <label for="cost">Kosten in €</label>
        <input type="number" id="cost" required>

        <div class="input-group space-between">
          <label>Was muss mitgebracht werden? (Optional)</label>
          <button type="button" id="add-item-to-bring" class="add-btn">+</button>
        </div>
        <div id="items-to-bring-container" class="dynamic-item-container">
          <div class="input-group">
            <input type="text" class="item-to-bring" placeholder="z.B. Feste Schuhe">
          </div>
        </div>

        <button type="submit">Programmpunkt hinzufügen</button>
        <div id="feedback"></div>
      </form>
    `;
  }

  connectedCallback() {
    const form = this.shadowRoot.querySelector('#add-item-form');
    const feedbackDiv = this.shadowRoot.querySelector('#feedback');

    // --- Location Logic ---
    const locationSelect = this.shadowRoot.querySelector('#location');
    const customLocationInput = this.shadowRoot.querySelector('#custom-location');
    locationSelect.addEventListener('change', () => {
      customLocationInput.style.display = locationSelect.value === 'anderer' ? 'block' : 'none';
    });

    // --- Additional Dates Logic ---
    const addDateButton = this.shadowRoot.querySelector('#add-additional-date');
    const datesContainer = this.shadowRoot.querySelector('#additional-dates-container');
    addDateButton.addEventListener('click', () => {
      const newInputGroup = document.createElement('div');
      newInputGroup.classList.add('input-group');
      newInputGroup.innerHTML = `
        <input type="date" class="additional-date" required>
        <input type="time" class="additional-time-from" required>
        <span>bis</span>
        <input type="time" class="additional-time-to" required>
      `;
      datesContainer.appendChild(newInputGroup);
    });

    // --- Items to Bring Logic ---
    const addItemButton = this.shadowRoot.querySelector('#add-item-to-bring');
    const itemsToBringContainer = this.shadowRoot.querySelector('#items-to-bring-container');
    addItemButton.addEventListener('click', () => {
      const newInputGroup = document.createElement('div');
      newInputGroup.classList.add('input-group');
      newInputGroup.innerHTML = `<input type="text" class="item-to-bring" placeholder="Weiterer Gegenstand">
      <button type="button" class="remove-item-btn">-</button>`;
      itemsToBringContainer.appendChild(newInputGroup);
      newInputGroup.querySelector('.remove-item-btn').addEventListener('click', () => {
        newInputGroup.remove();
      });
    });

    // --- Form Submission ---
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const itemsToBring = [...this.shadowRoot.querySelectorAll('.item-to-bring')]
        .map(input => input.value.trim())
        .filter(item => item);
      
      const additionalDates = [...this.shadowRoot.querySelectorAll('#additional-dates-container .input-group')].map(group => ({
          date: group.querySelector('.additional-date').value,
          time: {
              from: group.querySelector('.additional-time-from').value,
              to: group.querySelector('.additional-time-to').value
          }
      }));

      let location = locationSelect.value;
      if (location === 'anderer') {
          location = customLocationInput.value.trim();
      }

      const itemData = {
        organizer: this.shadowRoot.querySelector('#organizer').value,
        date: this.shadowRoot.querySelector('#date').value,
        time: {
          from: this.shadowRoot.querySelector('#time-from').value,
          to: this.shadowRoot.querySelector('#time-to').value,
        },
        additionalDates,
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
        location,
        meetingPoint: this.shadowRoot.querySelector('#meeting-point').value,
        cost: this.shadowRoot.querySelector('#cost').value,
        itemsToBring: itemsToBring,
      };

      try {
        await addDoc(collection(db, 'activities'), itemData);

        feedbackDiv.textContent = 'Programmpunkt erfolgreich hinzugefügt!';
        form.reset();
        
        // Reset dynamic fields
        itemsToBringContainer.querySelectorAll('.input-group:not(:first-child)').forEach(el => el.remove());
        datesContainer.querySelectorAll('.input-group').forEach(el => el.remove());
        customLocationInput.style.display = 'none';


        setTimeout(() => {
          feedbackDiv.textContent = '';
        }, 3000);

        this.dispatchEvent(new CustomEvent('course-added', { bubbles: true, composed: true }));

      } catch (error) {
        console.error("Fehler beim Hinzufügen des Programmpunkts: ", error);
        feedbackDiv.textContent = 'Fehler beim Speichern. Bitte versuchen Sie es erneut.';
      }
    });
  }
}

customElements.define('sofe-add-course-form', SofeAddCourseForm);
