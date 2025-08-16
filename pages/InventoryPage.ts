import { Page } from '@playwright/test';

export class InventoryPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async addItemToCart(itemName: string) {
    const itemSelector = `div.inventory_item:has-text("${itemName}") button:has-text("ADD TO CART")`;
    await this.page.click(itemSelector);
  }

  async goToCart() {
    await this.page.click('.shopping_cart_link');
  }
}
