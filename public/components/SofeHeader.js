class SofeHeader extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                header {
                    background-color: var(--dark-background);
                    color: var(--light-text);
                    padding: 1rem 2rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-bottom: 2px solid var(--primary-color);
                }
                h1 {
                    margin: 0;
                    font-size: 2rem;
                    cursor: pointer;
                }
                .admin-link {
                    text-decoration: none;
                    color: var(--light-text);
                    padding: 0.5rem 1rem;
                    border: 1px solid var(--primary-color);
                    border-radius: 5px;
                    transition: background-color 0.3s, color 0.3s;
                }
                .admin-link:hover {
                    background-color: var(--primary-color);
                    color: var(--dark-background);
                }
            </style>
            <header>
                <h1 onclick="window.location.hash = '#/'">Sommerferienprogramm</h1>
                <a href="/#/admin" class="admin-link">Admin</a>
            </header>
        `;
    }
}

customElements.define('sofe-header', SofeHeader);
