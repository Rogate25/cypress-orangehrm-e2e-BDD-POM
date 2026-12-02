Feature: Login and Add Multiple Admins

    Scenario: User logs in with valid credentials
        Given user is on the login page
        When user logs in using valid credentials
        Then user should see the dashboard page

    Scenario: User navigates to Admin page
        Given user is logged in
        When user navigates to Admin page
        Then user should see the Admin page

    Scenario Outline: Add new admin user
        Given user is logged in
        And user navigates to Admin page
        When user adds a new admin "<newUsername>" with role "<role>"
        Then the admin "<newUsername>" should appear in the user list

        Examples:
            | newUsername  | role  |
            | cypressuser1 | ESS   |
            | cypressuser2 | Admin |

    Scenario: Login using invalid credentials
        Given user is on the login page
        When user logs in using invalid credentials
        Then user should see an invalid credentials message