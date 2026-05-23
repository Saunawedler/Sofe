import { getFirestore, doc, updateDoc } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js';
import { db } from '../main.js'; // Import the shared db instance
import { themeStyles } from '../theme.js';

class SofeEditCourseModal extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.courseId = null;

        this.shadowRoot.innerHTML = `
            ${themeStyles}
            <style>
                :host {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-color: rgba(0,0,0,0.5);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 1000;
                }
                .modal-content {
                    background-color: var(--surface-color);
                    padding: 2rem;
                    border-radius: var(--border-radius);
                    box-shadow: var(--box-shadow-lifted);
                    width: 90%;
                    max-width: 600px;
                    max-height: 90vh;
                    overflow-y: auto;
                }
                form {
                    display: flex;
                    flex-direction: column;
                    gap: 1.2rem;
                }
                label {
                    font-weight: bold;
                    color: var(--text-color);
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
                 .input-group {
                    display: flex;
                    gap: 1rem;
                    align-items: center;
                }
                .button-group {
                    display: flex;
                    justify-content: flex-end;
                    gap: 1rem;
                    margin-top: 1.5rem;
                }
                button {
                    padding: 0.8rem 1.5rem;
                    border: none;
                    border-radius: 8px;
                    font-size: 1rem;
                    cursor: pointer;
                    transition: background-color 0.3s;
                }
                .save-btn {
                    background-color: var(--primary-color);
                    color: white;
                }
                .save-btn:hover {
                    background-color: var(--primary-color-hover);
                }
                .cancel-btn {
                    background-color: var(--secondary-color);
                    color: white;
                }
                .cancel-btn:hover {
                    background-color: var(--secondary-color-hover);
                }
            </style>
            <div class="modal-content">
                <h3>Programmpunkt bearbeiten</h3>
                <form id="edit-form">
                    <label for="title">Überschrift</label>
                    <input type="text" id="title" required>

                    <label for="summary">Kurzzusammenfassung</label>
                    <textarea id="summary" rows="3" required></textarea>

                    <label for="description">Beschreibung</label>
                    <textarea id="description" rows="5"></textarea>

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

                    <div class="button-group">
                        <button type="button" class="cancel-btn">Abbrechen</button>
                        <button type="submit" class="save-btn">Änderungen speichern</button>
                    </div>
                </form>
            </div>
        `;
    }

    connectedCallback() {
        this.shadowRoot.querySelector('.cancel-btn').addEventListener('click', () => {
            this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
        });

        this.shadowRoot.querySelector('#edit-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.saveCourse();
        });
    }

    set course(courseData) {
        this.courseId = courseData.id;
        this.shadowRoot.querySelector('#title').value = courseData.title || '';
        this.shadowRoot.querySelector('#summary').value = courseData.summary || '';
        this.shadowRoot.querySelector('#description').value = courseData.description || '';
        this.shadowRoot.querySelector('#min-participants').value = courseData.participants?.min ?? '';
        this.shadowRoot.querySelector('#max-participants').value = courseData.participants?.max ?? '';
    }

    async saveCourse() {
        if (!this.courseId) return;

        const updatedData = {
            title: this.shadowRoot.querySelector('#title').value,
            summary: this.shadowRoot.querySelector('#summary').value,
            description: this.shadowRoot.querySelector('#description').value,
             participants: {
                min: this.shadowRoot.querySelector('#min-participants').value,
                max: this.shadowRoot.querySelector('#max-participants').value,
            },
        };

        try {
            const courseRef = doc(db, 'activities', this.courseId);
            await updateDoc(courseRef, updatedData);

            this.dispatchEvent(new CustomEvent('course-updated', {
                bubbles: true,
                composed: true,
                detail: { courseId: this.courseId, ...updatedData }
            }));

            this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
        } catch (error) {
            console.error("Fehler beim Aktualisieren des Kurses: ", error);
            // Hier könnte man ein Fehlerfeedback für den Nutzer einbauen
        }
    }
}

customElements.define('sofe-edit-course-modal', SofeEditCourseModal);
