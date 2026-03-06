require("dotenv").config();

const config = {
  baseUrl: process.env.BASE_URL || "https://www.saucedemo.com/",
  headless: process.env.HEADLESS !== "false",
  defaultTimeoutMs: Number(process.env.DEFAULT_TIMEOUT_MS || 60000)
};

module.exports = { config };

