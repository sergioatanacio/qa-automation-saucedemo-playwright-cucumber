const { setWorldConstructor, World } = require("@cucumber/cucumber");
const { config } = require("./config");
const { LoginPage } = require("../../src/pages/LoginPage");
const { ProductsPage } = require("../../src/pages/ProductsPage");
const { CartPage } = require("../../src/pages/CartPage");
const { CheckoutPage } = require("../../src/pages/CheckoutPage");

class CustomWorld extends World {
  initializePages() {
    this.loginPage = new LoginPage(this.page, config.baseUrl);
    this.productsPage = new ProductsPage(this.page);
    this.cartPage = new CartPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
  }
}

setWorldConstructor(CustomWorld);

