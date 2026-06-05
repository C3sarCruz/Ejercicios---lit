import { LitElement, html, css } from 'lit';
import { mediator } from '../app-mediador.js';

class MyLoggin extends LitElement {
    static styles = css`
        div {
            border: 1px solid #ccc;
            padding: 10px;
        }

        h1 {
            text-align: center;
            font-size: 3rem;
        }

        h2{
            text-align: center;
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
    `;
    connectedCallback() {
        super.connectedCallback();
        mediator.register("login", this);
    }

    login() {
        mediator.login({ name: "CrzC" });
    }

    render() {
        const visible = mediator.state.view === "login";

        return html`
        <div ?hidden=${!visible}>
            <h1>BBVA</h1>
            <h2>Hola, bienvenido</h2>
            <button @click=${this.login}>Entrar</button>
        </div>
    `;
    }
}
customElements.define('my-loggin', MyLoggin);
