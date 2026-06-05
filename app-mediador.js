class AppMediator {
    constructor() {
        this.components = {};

        this.state = {
            user: null,
            accounts: [],
            selectedAccount: null,
            view: "login",
        };
    }

    register(name, component) {
        this.components[name] = component;
    }
    
    update() {
        Object.values(this.components).forEach((c) => {
            c.requestUpdate();
        });
    }

    setView(view) {
        this.state.view = view;
        this.update();
    }

    login(user) {
        this.state.user = user;

        this.state.accounts = [
            { id: 1, name: "Cuenta de Nómina", balance: 28000 },
            { id: 2, name: "Cuenta de Ahorro", balance: 1000 },
        ];

        this.setView("app");
    }

    selectAccount(account) {
        this.state.selectedAccount = account;
        this.setView("details");
    }
}

export const mediator = new AppMediator();