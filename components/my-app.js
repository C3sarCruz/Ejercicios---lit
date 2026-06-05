import { LitElement, html, css } from 'lit';
import { mediator } from '../app-mediador.js';

class MyApp extends LitElement {
    static properties = {
        accounts: { state: true },
        user: { state: true },
    };

    constructor() {
        super();
        this.accounts = [];
        this.user = null;
    }

    static styles = css`
        div {
            background-color: #4e4e4e;
            padding: 3rem;
            border-radius: 10px;
        }
        h2{
            text-align: center;
            font-size: 3rem;
        }

        .logout {
            position: absolute;
            top: 10px;
            right: 10px;
            padding: 8px 10px;
            border: none;
            border-radius: 3px;
            background-color: #130feb;
            color: white;
            font-size: 1.2rem;
            margin: 10px;
        }

        .logout:hover {
            transition: all 0.3s ease;
            box-shadow: 0 2px 5px rgba(255, 255, 255, 0.82);
            cursor: pointer;
        }

        .detail {
            display: block;
            margin: 20px auto;
            padding: 5px 20px;
            background-color: #2c2c2c;
            border: none;
            border-radius: 3px;
            color: #fae7f7;
            font-size: 1.2rem;
        }

        .detail:hover {
            transition: all 0.3s ease;
            box-shadow: 0 2px 5px rgba(255, 255, 255, 0.82);
            cursor: pointer;
        }
        
        ul {
            list-style: none;
            padding: 0;
            display: flex;
            flex-direction: column;
            gap: 1rem;
            text-align: center;
            font-size: 1.5rem;
        }

        li{
            margin: 30px;
        }

    `;

    connectedCallback() {
        super.connectedCallback();
        mediator.register("app", this);
    }

    select(acc) {
        mediator.selectAccount(acc);
    }

    logout() {
        mediator.setView("login");
    }

    render() {
        const visible = mediator.state.view === "app";
        const accounts = mediator.state.accounts;

        return html`
        <div ?hidden=${!visible}>
        <button class="logout" @click=${this.logout}>Logout</button>
            <h2>Cuentas</h2>

            <ul>
            ${accounts.map((acc) => html
                `<li>${acc.name} - $${acc.balance}
                    <button class="detail" @click=${() => this.select(acc)}>
                        Ver detalle
                    </button>
                </li>`
            )}
            </ul>
        </div>
        `;
    }
}

customElements.define('my-app', MyApp);
