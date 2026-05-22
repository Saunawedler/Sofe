import { themeStyles } from '../theme.js';

class SofeLoginView extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            ${themeStyles}
            <style>
                :host {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 80vh;
                }
                .login-container {
                    background-color: var(--surface-color);
                    padding: 3rem;
                    border-radius: var(--border-radius);
                    box-shadow: var(--box-shadow-lifted);
                    width: 100%;
                    max-width: 420px;
                    text-align: center;
                    animation: fadeIn 0.5s ease-out;
                }
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                h2 {
                    color: var(--text-color);
                    margin-bottom: 2rem;
                    font-size: 2.2rem;
                    font-weight: 600;
                }
                form {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }
                input {
                    padding: 1rem;
                    border: 1px solid var(--border-color);
                    border-radius: 8px;
                    font-size: 1rem;
                    transition: border-color 0.3s, box-shadow 0.3s;
                }
                input:focus {
                    outline: none;
                    border-color: var(--primary-color);
                    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
                }
                button {
                    padding: 1rem;
                    background: linear-gradient(90deg, var(--primary-color), var(--primary-color-hover));
                    color: white;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 1.1rem;
                    font-weight: 600;
                    transition: transform 0.2s, box-shadow 0.2s;
                }
                button:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 6px 20px rgba(0, 123, 255, 0.3);
                }
                .error {
                    color: var(--error-color);
                    margin-top: 1rem;
                    min-height: 1.2em;
                    font-size: 0.9rem;
                    font-weight: 500;
                    opacity: 0;
                    transition: opacity 0.3s;
                }
                .error.visible {
                    opacity: 1;
                }
            </style>
            <div class="login-container">
                <h2>Admin Login</h2>
                <form id="login-form">
                    <input type="password" id="password" placeholder="Passwort" required>
                    <button type="submit">Anmelden</button>
                </form>
                <p id="error-message" class="error"></p>
            </div>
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
        const errorElement = this.shadowRoot.getElementById('error-message');
        errorElement.textContent = message;
        errorElement.classList.add('visible');
    }
}

customElements.define('sofe-login-view', SofeLoginView);
