const { Given, When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");

Given("estoy en la pagina de login de Sauce Demo", async function () {
  await this.loginPage.visit();
});

Given(
  "inicio sesion como {string} con contrasena {string}",
  async function (username, password) {
    await this.loginPage.visit();
    await this.loginPage.login(username, password);
    await expect(this.productsPage.inventoryContainer).toBeVisible();
  }
);

When(
  "inicio sesion con usuario {string} y contrasena {string}",
  async function (username, password) {
    await this.loginPage.login(username, password);
  }
);

When("agrego el producto {string} al carrito", async function (productName) {
  await this.productsPage.addProductToCartByName(productName);
});

When("abro el carrito de compras", async function () {
  await this.productsPage.openCart();
});

When("continuo al checkout", async function () {
  await this.cartPage.proceedToCheckout();
});

When(
  "ingreso los datos del checkout nombre {string} apellido {string} codigoPostal {string}",
  async function (firstName, lastName, zipCode) {
    await this.checkoutPage.fillCustomerInformation(firstName, lastName, zipCode);
    await this.checkoutPage.continueCheckout();
  }
);

When("finalizo la compra", async function () {
  await this.checkoutPage.finishPurchase();
});

Then("debo ser redirigido a la pagina de productos", async function () {
  await expect(this.productsPage.inventoryContainer).toBeVisible();
  await expect(this.page).toHaveURL(/inventory\.html/);
});

Then("debo ver el error de login {string}", async function (expectedMessage) {
  await expect(this.loginPage.errorMessage).toBeVisible();
  await expect(this.loginPage.errorMessage).toHaveText(expectedMessage);
});

Then("el indicador del carrito debe mostrar {string}", async function (expectedCount) {
  await expect(this.productsPage.cartBadge).toHaveText(expectedCount);
});

Then("debo ver el producto {string} en el carrito", async function (productName) {
  const names = await this.cartPage.getProductNames();
  expect(names).toContain(productName);
});

Then(
  "debo ver el titulo de confirmacion del checkout {string}",
  async function (expectedTitle) {
    await expect(this.checkoutPage.confirmationTitle).toHaveText(expectedTitle);
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
  }
);
