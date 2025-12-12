const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:5500/src",
    specPattern: "tests/**/*.cy.js",
    supportFile: false,
  },
});
