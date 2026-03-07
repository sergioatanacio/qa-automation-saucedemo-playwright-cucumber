const fs = require("fs");
const path = require("path");
const { chromium } = require("@playwright/test");
const {
  BeforeAll,
  AfterAll,
  Before,
  After,
  setDefaultTimeout,
  Status
} = require("@cucumber/cucumber");
const { config } = require("./config");

let browser;

setDefaultTimeout(config.defaultTimeoutMs);

BeforeAll(async function () {
  fs.mkdirSync(path.resolve("reports"), { recursive: true });
  fs.mkdirSync(path.resolve("reports", "screenshots"), { recursive: true });
  browser = await chromium.launch({
    headless: config.headless,
    slowMo: config.slowMoMs
  });
});

Before(async function () {
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
  this.initializePages();
});

After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const safeName = scenario.pickle.name.replace(/[^a-zA-Z0-9-_]/g, "_");
    const screenshotPath = path.resolve(
      "reports",
      "screenshots",
      `${Date.now()}-${safeName}.png`
    );
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
  }

  if (this.context) {
    await this.context.close();
  }
});

AfterAll(async function () {
  if (browser) {
    await browser.close();
  }
});
