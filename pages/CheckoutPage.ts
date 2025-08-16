import { Page } from '@playwright/test';

export class CheckoutPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async fillCheckoutInfo(firstName: string, lastName: string, zipCode: string) {
    await this.page.fill('[data-test="firstName"]', firstName);
    await this.page.fill('[data-test="lastName"]', lastName);
    await this.page.fill('[data-test="postalCode"]', zipCode);
    await this.page.getByRole('button', { name: 'CONTINUE' }).click();
  }

  async finishCheckout() {
    await this.page.getByRole('link', { name: 'FINISH' }).click();
  }

  async getSuccessMessage(): Promise<string> {
    return this.page.textContent('.complete-text');
  }
}
