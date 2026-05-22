import { themeStyles } from '../theme.js';

class SofeApp extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            ${themeStyles}
            <style>
                :host {
                    display: flex;
                    flex-direction: column;
                    min-height: 100vh;
                    background-color: var(--background-color);
                }

                main {
                    flex-grow: 1;
                    padding: 2rem;
                }
            </style>
            <sofe-header></sofe-header>
            <main>
                <slot></slot> 
            </main>
            <sofe-footer></sofe-footer>
        `;
    }
}

customElements.define('sofe-app', SofeApp);
