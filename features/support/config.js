require("dotenv").config();

const config = {
  baseUrl: process.env.BASE_URL || "https://www.saucedemo.com/",
  headless: process.env.HEADLESS !== "false",
  slowMoMs: Number(process.env.SLOW_MO_MS || 0),
  defaultTimeoutMs: Number(process.env.DEFAULT_TIMEOUT_MS || 60000)
};

module.exports = { config };
