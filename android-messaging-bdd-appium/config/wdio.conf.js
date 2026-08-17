require("dotenv").config();

exports.config = {
  runner: "local",
  hostname: process.env.APPIUM_HOST || "127.0.0.1",
  port: Number(process.env.APPIUM_PORT || 4723),
  path: "/",
  specs: ["../features/**/*.feature"],
  maxInstances: 1,

  capabilities: [{
    platformName: "Android",
    "appium:automationName": "UiAutomator2",
    "appium:deviceName": process.env.ANDROID_DEVICE_NAME || "Android_Emulator",
    "appium:udid": process.env.ANDROID_UDID || "emulator-5554",
    "appium:platformVersion": "15",
    "appium:noReset": true,
    "appium:autoGrantPermissions": true,
    "appium:newCommandTimeout": 120,
    "appium:appPackage": "com.google.android.apps.messaging",
    "appium:appActivity": ".ui.ConversationListActivity"
  }],

  logLevel: "info",
  bail: 0,
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 2,

  framework: "cucumber",
  reporters: [
    "spec"
  ],

  cucumberOpts: {
    require: [
      "./features/step-definitions/**/*.js",
      "./features/support/**/*.js"
    ],
    timeout: 120000,
    failFast: false,
    snippets: true,
    format: [
      "progress",
      ["json", "./reports/cucumber-report.json"]
    ],
    tags: "@message"
  },

  services: [
    ["appium", {
      args: {
        relaxedSecurity: true
      },
      command: "appium"
    }]
  ],

  onComplete: function () {
    console.log("Test execution completed. Run: npm run report");
  }
};
