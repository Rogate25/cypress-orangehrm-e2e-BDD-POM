const { defineConfig } = require('cypress');

const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');

const {
    addCucumberPreprocessorPlugin
} = require('@badeball/cypress-cucumber-preprocessor');

const createEsbuildPlugin = require('@badeball/cypress-cucumber-preprocessor/esbuild');

module.exports = defineConfig({

    e2e: {

        baseUrl: 'https://opensource-demo.orangehrmlive.com/web/index.php',

        specPattern: 'cypress/e2e/features/**/*.feature',

        async setupNodeEvents(on, config) {

            await addCucumberPreprocessorPlugin(on, config);

            on('file:preprocessor', createBundler({
                plugins: [
                    createEsbuildPlugin.default(config)
                ]
            }));

            require('cypress-mochawesome-reporter/plugin')(on);

            return config;
        },

        screenshotOnRunFailure: true
    },

    reporter: 'cypress-mochawesome-reporter',

    reporterOptions: {
        reportDir: 'cypress/reports',
        charts: true,
        embeddedScreenshots: true,
        inlineAssets: true,
        saveAllAttempts: false
    }

});