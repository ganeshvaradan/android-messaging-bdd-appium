const reporter = require("cucumber-html-reporter");

const options = {
  theme: "bootstrap",
  jsonFile: "./reports/cucumber-report.json",
  output: "./reports/cucumber-report.html",
  reportSuiteAsScenarios: true,
  launchReport: false,
  metadata: {
    "App": "Android Messages",
    "Automation": "Appium + WebdriverIO",
    "Framework": "Cucumber BDD",
    "Platform": "Android Emulator",
    "Language": "JavaScript"
  },
  screenshotsDirectory: "./reports/screenshots",
  storeScreenshots: true
};

reporter.generate(options);
console.log("HTML report generated at reports/cucumber-report.html");
