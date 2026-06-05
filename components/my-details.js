import { LitElement, html, css } from 'lit';
import { mediator } from '../app-mediador.js';

class MyDetails extends LitElement {

    static properties = {
        account: { state: true },
    };

    constructor() {
        super();
        this.account = null;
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

        button {
            display: block;
            margin: 0 auto;
            padding: 10px 20px;
            background-color: white;
            border: none;
            border-radius: 3px;
            color: #130feb;
            font-size: 1.2rem;
        }

        button:hover {
            transition: all 0.3s ease;
            box-shadow: 0 2px 5px rgba(255, 255, 255, 0.82);
            cursor: pointer;
        }
        
        p {
            list-style: none;
            padding: 0;
            display: flex;
            flex-direction: column;
            gap: 1rem;
            text-align: center;
            font-size: 1.5rem;
        }
    `;

    connectedCallback() {
        super.connectedCallback();
        mediator.register("details", this);
    }

    volver() {
        mediator.setView("app");
    }

    render() {
        const visible = mediator.state.view === "details";
        const acc = mediator.state.selectedAccount;

        return html`
        <div ?hidden=${!visible}>
        <h2>Detalle</h2>
            ${acc ? html`<p>${acc.name}</p><p>$${acc.balance}</p>` : html`<p>No hay cuenta</p>`}
            <button @click=${this.volver}>Volver</button>
        </div>
    `;
    }
}
customElements.define('my-details', MyDetails);