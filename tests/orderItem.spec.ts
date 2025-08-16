import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Order an item', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Step 1: Navigate to login page and login
  await loginPage.navigate();
  await loginPage.login('standard_user', 'secret_sauce');

  // Step 2: Add item to cart
  await inventoryPage.addItemToCart('Sauce Labs Bolt T-Shirt');
  await inventoryPage.goToCart();

  // Step 3: Proceed to checkout
  await cartPage.proceedToCheckout();

  // Step 4: Fill checkout information
  await checkoutPage.fillCheckoutInfo('Mukunthan', 'Ragavan', '100');

  // Step 5: Finish checkout and verify success message
  await checkoutPage.finishCheckout();
  const successMessage = (await checkoutPage.getSuccessMessage()).replace(/\s+/g, ' ').trim();
  expect(successMessage).toBe('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
});
