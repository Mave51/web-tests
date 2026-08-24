import { test } from '../fixtures';
import { MainPage } from '../../pages/MainPage';

test('Search for product and view product details', async ({ page }) => {
  const mainPage = new MainPage(page);
  const productPage = await mainPage.goToProductsPage();
  const searchedProductsPage = await productPage.searchForProduct('Top');
  const productDetailsPage = await searchedProductsPage.viewProduct('Blue Top');

  await productDetailsPage.assertProductNameEquals('Blue Top');
});
