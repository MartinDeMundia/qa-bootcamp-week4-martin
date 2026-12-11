

import { test, expect } from '@playwright/test';
import { ProductListPage } from '../pages/ProductSearchPage';

test('TC04 - filters products by selected category', async ({ page }) => {
  const productListPage = new ProductListPage(page);

  await productListPage.goto();

  // Wait for the product catalogue to finish loading.
  await expect.poll(
    async () => {
      const names = await productListPage.getProductNames();

      console.log('Waiting for catalogue:', names.length);

      return names.length;
    },
    {
      message: 'Product catalogue should load before category filtering',
      timeout: 30000,
      intervals: [500, 1000, 2000],
    }
  ).toBeGreaterThan(0);

  const productsBeforeFilter =
    await productListPage.getProductNames();

  console.log('Products before filtering:', productsBeforeFilter);

  // Select the Hammer category.
  await productListPage.filterByCategory('Hammer');

  // Wait until the filtered results are different.
  await expect.poll(
    () => productListPage.getProductNames(),
    {
      message: 'Products should update after selecting the Hammer category',
      timeout: 20000,
      intervals: [500, 1000, 2000],
    }
  ).not.toEqual(productsBeforeFilter);

  const productsAfterFilter =
    await productListPage.getProductNames();

  console.log('Products after filtering:', productsAfterFilter);

  // Confirm that the category filter returned products.
  expect(productsAfterFilter.length).toBeGreaterThan(0);
});




// import { test, expect } from '@playwright/test';
// import { ProductListPage } from '../pages/ProductSearchPage';

// test('TC04 - filters products by selected category', async ({ page }) => {
//   const productListPage = new ProductListPage(page);

//   await productListPage.goto();

//   const productsBeforeFilter =
//     await productListPage.getProductNames();

//   console.log('Products before filtering:', productsBeforeFilter);

//   expect(productsBeforeFilter.length).toBeGreaterThan(0);

//   await productListPage.filterByCategory('Hammer');

//   await expect.poll(
//     () => productListPage.getProductNames(),
//     {
//       message: 'Products should update after selecting the Hammer category',
//     }
//   ).not.toEqual(productsBeforeFilter);

//   const productsAfterFilter =
//     await productListPage.getProductNames();

//   console.log('Products after filtering:', productsAfterFilter);

//   expect(productsAfterFilter.length).toBeGreaterThan(0);
// });
