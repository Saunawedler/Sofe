import { themeStyles } from '../theme.js';

class SofeFooter extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      ${themeStyles}
      <style>
        footer {
          display: block;
          padding: 2rem;
          background-color: var(--surface-color);
          text-align: center;
          border-top: 1px solid var(--border-color);
          color: var(--text-color-secondary);
        }
      </style>
      <footer>
        <p>&copy; 2024 Ferienprogramm. Alle Rechte vorbehalten.</p>
      </footer>
    `;
  }
}

customElements.define('sofe-footer', SofeFooter);
