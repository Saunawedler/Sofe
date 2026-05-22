
import './SofeAddCourseForm.js';

class SofeAdminView extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
            display: block;
            padding: 2rem;
            background-color: #f0f2f5; /* Light gray background */
        }
        .container {
            background-color: #ffffff;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
            max-width: 800px;
            margin: 0 auto;
        }
        h2 {
            color: var(--primary-color, #333);
            margin-bottom: 1.5rem;
            font-size: 2rem;
            text-align: center;
            border-bottom: 2px solid var(--primary-color, #333);
            padding-bottom: 0.5rem;
        }
        p {
            text-align: center;
            color: #666;
            margin-bottom: 2rem;
        }
      </style>
      <div class="container">
        <h2>Admin-Bereich</h2>
        <p>Hier können Sie die Kursangebote verwalten.</p>
        <sofe-add-course-form></sofe-add-course-form>
      </div>
    `;
  }
}

customElements.define('sofe-admin-view', SofeAdminView);
