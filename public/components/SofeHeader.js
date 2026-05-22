import { themeStyles } from '../theme.js';

class SofeHeader extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            ${themeStyles}
            <style>
                header {
                    background-color: var(--surface-color);
                    color: var(--text-color);
                    padding: 1rem 2rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-bottom: 1px solid var(--border-color);
                    box-shadow: var(--box-shadow-soft);
                }
                h1 {
                    margin: 0;
                    font-size: 1.8rem;
                    font-weight: 800;
                    color: var(--primary-color);
                    cursor: pointer;
                }
                .admin-link {
                    text-decoration: none;
                    color: var(--primary-color);
                    padding: 0.6rem 1.2rem;
                    border: 1px solid var(--primary-color);
                    border-radius: 8px;
                    font-weight: 600;
                    transition: background-color 0.3s, color 0.3s;
                }
                .admin-link:hover {
                    background-color: var(--primary-color);
                    color: #ffffff;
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
