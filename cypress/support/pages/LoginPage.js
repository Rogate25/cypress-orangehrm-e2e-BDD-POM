class LoginPage {

    // Membuka halaman login
    visit() {
        cy.visit('/auth/login');
    }

    // Mengisi username
    inputUsername(username) {
        cy.get("[name='username']").type(username);
    }

    // Mengisi password
    inputPassword(password) {
        cy.get("[name='password']").type(password);
    }

    // Klik tombol login
    clickLogin() {
        cy.get("[type='submit']").click();
    }

    // Proses login
    login(username, password) {
        this.inputUsername(username);
        this.inputPassword(password);
        this.clickLogin();
    }

    // Validasi pesan error
    validateInvalidCredentials() {
        cy.contains("Invalid credentials").should("be.visible");
    }
}

export default new LoginPage();