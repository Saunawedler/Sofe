import { themeStyles } from '../theme.js';
import './SofeAddCourseForm.js';
import './SofeCourseList.js';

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
      </style>
      <div class="container">
        <button id="logout-button">Logout</button>
        <h2>Admin-Bereich</h2>
        <sofe-add-course-form></sofe-add-course-form>
        <hr>
        <h3>Aktuelle Kurse</h3>
        <sofe-course-list is-admin></sofe-course-list>
      </div>
    `;
  }

  connectedCallback() {
      this.shadowRoot.getElementById('logout-button').addEventListener('click', () => {
          this.dispatchEvent(new CustomEvent('logout', { bubbles: true, composed: true }));
      });
  }
}

customElements.define('sofe-admin-view', SofeAdminView);
