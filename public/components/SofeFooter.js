class SofeFooter extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          padding: 1rem;
          background-color: #f1f1f1;
          text-align: center;
        }
      </style>
      <footer>
        <p>&copy; 2024 Ferienprogramm. Alle Rechte vorbehalten.</p>
      </footer>
    `;
  }
}

customElements.define('sofe-footer', SofeFooter);
