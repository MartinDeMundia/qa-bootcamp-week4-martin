
import { test, expect } from '@playwright/test';
import { ProductListPage } from '../pages/ProductSearchPage';

test('TC04 - filters products by selected category', async ({ page }) => {
  const productListPage = new ProductListPage(page);

  await productListPage.goto();

  const productsBeforeFilter =
    await productListPage.getProductNames();

  console.log('Products before filtering:', productsBeforeFilter);

  expect(productsBeforeFilter.length).toBeGreaterThan(0);

  await productListPage.filterByCategory('Hammer');

  await expect.poll(
    () => productListPage.getProductNames(),
    {
      message: 'Products should update after selecting the Hammer category',
    }
  ).not.toEqual(productsBeforeFilter);

  const productsAfterFilter =
    await productListPage.getProductNames();

  console.log('Products after filtering:', productsAfterFilter);

  expect(productsAfterFilter.length).toBeGreaterThan(0);
});
