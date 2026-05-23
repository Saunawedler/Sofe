import { doc, deleteDoc } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js';
import { db } from '../main.js';
import { themeStyles } from '../theme.js';

class SofeCourseItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  set course(course) {
    this._course = course;
    this.render();
  }

  get course() {
    return this._course;
  }
  
  set isAdmin(isAdmin) {
    this._isAdmin = !!isAdmin; // Ensure it's a boolean
    this.render();
  }

  render() {
    if (!this.course) return;

    const { title, summary, description, date, time, location, meetingPoint, participants, age, cost, organizer } = this.course;
    const formattedDate = new Date(date).toLocaleDateString('de-DE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // Define the details HTML based on the user role.
    let detailsHtml;
    if (this._isAdmin) {
        // ADMIN VIEW: All details are visible by default, no <details> toggle.
        detailsHtml = `
            <div class="details-wrapper">
                <div class="details admin-details">
                    <div class="detail-item"><strong>Datum:</strong> ${formattedDate}</div>
                    <div class="detail-item"><strong>Uhrzeit:</strong> ${time.from} - ${time.to} Uhr</div>
                    <div class="detail-item"><strong>Ort:</strong> ${location}</div>
                    <div class="detail-item"><strong>Treffpunkt:</strong> ${meetingPoint}</div>
                    <div class="detail-item"><strong>Alter:</strong> ${age.from} - ${age.to} Jahre</div>
                    <div class="detail-item"><strong>Kosten:</strong> ${cost}€</div>
                    <div class="detail-item"><strong>Min. Teilnehmer:</strong> ${participants.min}</div>
                    <div class="detail-item"><strong>Max. Teilnehmer:</strong> ${participants.max}</div>
                </div>
                ${description ? `<p class="description">${description}</p>` : ''}
            </div>
        `;
    } else {
        // PUBLIC VIEW: Details are collapsible.
        detailsHtml = `
            <details>
                <summary>Mehr Details anzeigen</summary>
                <div class="details">
                    <div class="detail-item"><strong>Datum:</strong> ${formattedDate}</div>
                    <div class="detail-item"><strong>Uhrzeit:</strong> ${time.from} - ${time.to} Uhr</div>
                    <div class="detail-item"><strong>Ort:</strong> ${location}</div>
                    <div class="detail-item"><strong>Treffpunkt:</strong> ${meetingPoint}</div>
                    <div class="detail-item"><strong>Alter:</strong> ${age.from} - ${age.to} Jahre</div>
                    <div class="detail-item"><strong>Kosten:</strong> ${cost}€</div>
                </div>
                ${description ? `<p class="description">${description}</p>` : ''}
            </details>
        `;
    }

    this.shadowRoot.innerHTML = `
        ${themeStyles}
        <style>
            :host {
                display: block; background: var(--surface-color);
                border-radius: var(--border-radius); box-shadow: var(--box-shadow-soft);
                padding: 1.5rem; transition: transform 0.2s, box-shadow 0.2s;
            }
            :host(:hover) { transform: translateY(-5px); box-shadow: var(--box-shadow-lifted); }
            h3 { color: var(--primary-color); margin-top: 0; font-size: 1.5rem; }
            p { color: var(--text-color-secondary); margin-bottom: 0.5rem; line-height: var(--line-height-base); }
            .organizer { font-style: italic; margin-bottom: 1rem; }
            .description { margin-top: 1rem; }
            .details { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 1rem; }
            .detail-item strong { color: var(--text-color); }
            .actions { margin-top: 1.5rem; text-align: right; }
            .delete-btn, .edit-btn { padding: 0.6rem 1.2rem; border: none; border-radius: 6px; cursor: pointer; font-size: 0.9rem; transition: background-color 0.3s; }
            .delete-btn { background-color: var(--error-color); color: white; margin-left: 0.5rem; }
            .delete-btn:hover { background-color: #c82333; }
            .edit-btn { background-color: var(--secondary-color); color: white; }
            .edit-btn:hover { background-color: var(--secondary-color-hover); }
            summary { list-style: none; cursor: pointer; font-weight: bold; color: var(--primary-color); display: inline-block; margin-top: 1rem; }
            summary::-webkit-details-marker { display: none; }
            summary:hover { text-decoration: underline; }
        </style>
        <article>
            <h3>${title}</h3>
            <p class="organizer">Veranstaltet von: ${organizer}</p>
            <p>${summary}</p>

            ${detailsHtml}
            
            ${this._isAdmin ? `
            <div class="actions">
                <button class="edit-btn">Bearbeiten</button>
                <button class="delete-btn">Löschen</button>
            </div>
            ` : ''}
        </article>
    `;

    if (this._isAdmin) {
        this.shadowRoot.querySelector('.delete-btn').addEventListener('click', () => this.handleDelete());
        this.shadowRoot.querySelector('.edit-btn').addEventListener('click', () => this.handleEdit());
    }
  }

  handleDelete() {
    if (confirm(`Möchten Sie den Kurs "${this.course.title}" wirklich löschen?`)) {
        const courseRef = doc(db, 'activities', this.course.id);
        deleteDoc(courseRef)
            .then(() => {
                this.dispatchEvent(new CustomEvent('course-deleted', { bubbles: true, composed: true, detail: { courseId: this.course.id } }));
            })
            .catch(error => {
                console.error("Fehler beim Löschen des Kurses: ", error);
            });
    }
  }

  handleEdit() {
      this.dispatchEvent(new CustomEvent('edit-course-requested', {
          bubbles: true,
          composed: true,
          detail: { courseId: this.course.id }
      }));
  }
}

customElements.define('sofe-course-item', SofeCourseItem);
