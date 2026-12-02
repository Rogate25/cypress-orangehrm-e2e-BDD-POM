import {
    Given,
    When,
    Then
} from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import AdminPage from "../pages/AdminPage";


// ================================
// LOGIN
// ================================

// Membuka halaman login
Given('user is on the login page', () => {
    LoginPage.visit();
});

// Login menggunakan akun valid
When('user logs in using valid credentials', () => {

    cy.fixture('loginData').then((data) => {

        LoginPage.login(
            data.validUser.username,
            data.validUser.password
        );

    });
});

// Validasi dashboard
Then('user should see the dashboard page', () => {
    DashboardPage.validateDashboard();
});


// ================================
// NAVIGASI ADMIN
// ================================

// Login terlebih dahulu
Given('user is logged in', () => {

    cy.fixture('loginData').then((data) => {

        LoginPage.visit();

        LoginPage.login(
            data.validUser.username,
            data.validUser.password
        );

        DashboardPage.validateDashboard();

    });

});

// Navigasi ke halaman Admin
When('user navigates to Admin page', () => {
    DashboardPage.clickAdmin();
});

// Validasi halaman Admin
Then('user should see the Admin page', () => {
    AdminPage.validateAdminPage();
});


// ================================
// ADD ADMIN USER
// ================================

// Menambahkan user baru
When('user adds a new admin {string} with role {string}', (username, role) => {

    cy.fixture('adminData').then((data) => {

        const user = data.users.find(
            (item) => item.username === username
        );

        if (!user) {
            throw new Error("User tidak ditemukan di fixture");
        }

        AdminPage.addUser(user, role);

    });

});

// Validasi user berhasil dibuat
Then('the admin {string} should appear in the user list', (username) => {

    AdminPage.validateUser(username);

});


// ================================
// NEGATIVE LOGIN
// ================================

// Login menggunakan akun tidak valid
When('user logs in using invalid credentials', () => {

    cy.fixture('loginData').then((data) => {

        LoginPage.login(
            data.invalidUser.username,
            data.invalidUser.password
        );

    });

});

// Validasi pesan error
Then('user should see an invalid credentials message', () => {

    LoginPage.validateInvalidCredentials();

});