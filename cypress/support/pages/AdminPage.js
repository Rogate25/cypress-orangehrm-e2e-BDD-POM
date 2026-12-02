class AdminPage {

    // Validasi halaman Admin
    validateAdminPage() {
        cy.url().should("include", "viewSystemUsers");

        cy.contains("System Users").should("be.visible");

        cy.contains("button", "Add").should("be.visible");

        cy.screenshot("02-admin-page");
    }

    // Klik tombol Add
    clickAdd() {
        cy.contains("button", "Add").click();

        cy.url().should("include", "saveSystemUser");

        cy.contains("Add User").should("be.visible");
    }

    // Memilih User Role
    selectRole(role) {
        cy.get(".oxd-select-text").eq(0).click();

        cy.contains(".oxd-select-option", role).click();
    }

    // Mengisi Employee Name
    inputEmployeeName(name) {
        cy.get('input[placeholder="Type for hints..."]')
            .type(name);

        cy.contains(".oxd-autocomplete-option", name)
            .should("be.visible")
            .click();
    }

    // Memilih Status
    selectStatus(status) {
        cy.get(".oxd-select-text").eq(1).click();

        cy.contains(".oxd-select-option", status).click();
    }

    // Mengisi Username
    inputUsername(username) {
        cy.contains(".oxd-input-group", "Username")
            .find("input")
            .type(username);
    }

    // Mengisi Password
    inputPassword(password) {
        cy.contains(".oxd-input-group", "Password")
            .find("input")
            .type(password);
    }

    // Konfirmasi Password
    confirmPassword(password) {
        cy.contains(".oxd-input-group", "Confirm Password")
            .find("input")
            .type(password);
    }

    // Menambahkan user baru
    addUser(user, role) {
        this.clickAdd();

        this.selectRole(role);
        this.inputEmployeeName(user.employeeName);
        this.selectStatus(user.status);
        this.inputUsername(user.username);
        this.inputPassword(user.password);
        this.confirmPassword(user.password);

        cy.contains("button", "Save").should("be.enabled").click();
    }

    // Validasi user yang berhasil dibuat
    validateUser(username) {
        cy.contains("Successfully Saved").should("be.visible");

        cy.contains(".oxd-input-group", "Username")
            .find("input")
            .clear()
            .type(username);

        cy.contains("button", "Search").click();

        cy.get(".oxd-table-body")
            .should("contain", username);

        cy.screenshot("03-admin-user-result");
    }
}

export default new AdminPage();