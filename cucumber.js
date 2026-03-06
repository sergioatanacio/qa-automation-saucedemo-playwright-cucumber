module.exports = {
  default: {
    require: ["features/support/**/*.js", "features/step-definitions/**/*.js"],
    format: [
      "progress-bar",
      "summary",
      "html:reports/cucumber-report.html",
      "json:reports/cucumber-report.json"
    ],
    publishQuiet: true
  }
};

