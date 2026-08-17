const { Before, After } = require("@wdio/cucumber-framework");

Before(async () => {
  console.log("\nStarting scenario...");
});

After(async function (scenario) {
  if (scenario.result && scenario.result.status === "failed") {
    try {
      const screenshot = await browser.takeScreenshot();
      console.log("Failure screenshot captured.");
      this.attach(Buffer.from(screenshot, "base64"), "image/png");
    } catch (e) {
      console.log("Could not capture screenshot:", e.message);
    }
  }
});
