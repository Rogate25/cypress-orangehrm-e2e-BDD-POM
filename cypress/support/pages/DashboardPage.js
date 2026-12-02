class DashboardPage {

    // Validasi halaman dashboard
    validateDashboard() {
        cy.url().should("include", "dashboard");
        cy.contains("Dashboard").should("be.visible");

        cy.screenshot("01-dashboard");
    }

    // Klik menu Admin
    clickAdmin() {
        cy.get(".oxd-main-menu").should("be.visible");

        cy.contains("Admin").click();
    }
}

export default new DashboardPage();