class SofeLoginView extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    max-width: 400px;
                    margin: 4rem auto;
                    padding: 2rem;
                    background-color: var(--color-background-soft);
                    border-radius: 8px;
                    text-align: center;
                    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
                }
                h2 {
                    color: var(--color-heading);
                    margin-top: 0;
                    font-weight: 600;
                }
                form {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }
                input {
                    padding: 0.8rem;
                    border: 1px solid var(--color-border);
                    border-radius: 4px;
                    background-color: var(--color-background);
                    color: var(--color-text);
                    font-size: 1rem;
                }
                button {
                    padding: 0.8rem;
                    background-color: var(--color-primary);
                    color: white;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 1rem;
                    font-weight: 600;
                    transition: background-color 0.3s;
                }
                button:hover {
                    background-color: #0056b3;
                }
                .error {
                    color: var(--color-error);
                    margin-top: 1rem;
                    min-height: 1.2em;
                    font-size: 0.9rem;
                }
            </style>
            <h2>Admin Login</h2>
            <form id="login-form">
                <input type="password" id="password" placeholder="Passwort" required>
                <button type="submit">Anmelden</button>
            </form>
            <p id="error-message" class="error"></p>
        `;
    }

    connectedCallback() {
        this.shadowRoot.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const password = this.shadowRoot.getElementById('password').value;
            this.dispatchEvent(new CustomEvent('login-attempt', {
                detail: { password },
                bubbles: true,
                composed: true
            }));
        });
    }

    displayError(message) {
        this.shadowRoot.getElementById('error-message').textContent = message;
    }
}

customElements.define('sofe-login-view', SofeLoginView);
