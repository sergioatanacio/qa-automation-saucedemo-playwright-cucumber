class ProductsPage {
  constructor(page) {
    this.page = page;
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async addProductToCartByName(productName) {
    const productCard = this.page.locator(".inventory_item", {
      has: this.page.locator(".inventory_item_name", { hasText: productName })
    });
    await productCard.locator('button:has-text("Add to cart")').click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = { ProductsPage };

