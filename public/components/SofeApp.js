class SofeApp extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: flex;
                    flex-direction: column;
                    min-height: 100vh;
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
