const { Given, When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");

Given("I am on the Sauce Demo login page", async function () {
  await this.loginPage.visit();
});

Given(
  "I am logged in as {string} with password {string}",
  async function (username, password) {
    await this.loginPage.visit();
    await this.loginPage.login(username, password);
    await expect(this.productsPage.inventoryContainer).toBeVisible();
  }
);

When(
  "I login with username {string} and password {string}",
  async function (username, password) {
    await this.loginPage.login(username, password);
  }
);

When("I add product {string} to the cart", async function (productName) {
  await this.productsPage.addProductToCartByName(productName);
});

When("I open the shopping cart", async function () {
  await this.productsPage.openCart();
});

When("I proceed to checkout", async function () {
  await this.cartPage.proceedToCheckout();
});

When(
  "I provide checkout information firstName {string} lastName {string} zipCode {string}",
  async function (firstName, lastName, zipCode) {
    await this.checkoutPage.fillCustomerInformation(firstName, lastName, zipCode);
    await this.checkoutPage.continueCheckout();
  }
);

When("I finish the purchase", async function () {
  await this.checkoutPage.finishPurchase();
});

Then("I should be redirected to the products page", async function () {
  await expect(this.productsPage.inventoryContainer).toBeVisible();
  await expect(this.page).toHaveURL(/inventory\.html/);
});

Then("I should see login error {string}", async function (expectedMessage) {
  await expect(this.loginPage.errorMessage).toBeVisible();
  await expect(this.loginPage.errorMessage).toHaveText(expectedMessage);
});

Then("the cart badge should show {string}", async function (expectedCount) {
  await expect(this.productsPage.cartBadge).toHaveText(expectedCount);
});

Then("I should see product {string} in the cart", async function (productName) {
  const names = await this.cartPage.getProductNames();
  expect(names).toContain(productName);
});

Then(
  "I should see checkout confirmation title {string}",
  async function (expectedTitle) {
    await expect(this.checkoutPage.confirmationTitle).toHaveText(expectedTitle);
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
  }
);

