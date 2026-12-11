
import { test, expect } from '@playwright/test';

const API_BASE_URL = 'https://api.practicesoftwaretesting.com';

test('TC-01 - API validates product search, price filtering and ascending sort', async ({ request }) => {

  // 1. Search products by name.
  const searchResponse = await request.get(
    `${API_BASE_URL}/products/search`,
    {
      params: {
        q: 'pliers'
      }
    }
  );

  expect(searchResponse.status()).toBe(200);

  const searchBody = await searchResponse.json();
  const searchProducts = searchBody.data;

  expect(Array.isArray(searchProducts)).toBe(true);
  expect(searchProducts.length).toBeGreaterThan(0);

  // Verify every returned product matches the search term.
  for (const product of searchProducts) {
    expect(product.name.toLowerCase()).toContain('pliers');
  }

  console.log('API search results:', searchProducts);

  // 2. Retrieve products within the inclusive price range.
  const priceResponse = await request.get(
    `${API_BASE_URL}/products`,
    {
      params: {
        between: 'price,1,100'
      }
    }
  );

  expect(priceResponse.status()).toBe(200);

  const priceBody = await priceResponse.json();
  const priceProducts = priceBody.data;

  expect(Array.isArray(priceProducts)).toBe(true);

  for (const product of priceProducts) {
    expect(Number(product.price)).toBeGreaterThanOrEqual(1);
    expect(Number(product.price)).toBeLessThanOrEqual(100);
  }

  console.log('Price-filtered products:', priceProducts);

  // 3. Retrieve products sorted by ascending price.
  const sortResponse = await request.get(
    `${API_BASE_URL}/products`,
    {
      params: {
        sort: 'price,asc'
      }
    }
  );

  expect(sortResponse.status()).toBe(200);

  const sortBody = await sortResponse.json();
  const sortedProducts = sortBody.data;

  expect(Array.isArray(sortedProducts)).toBe(true);
  expect(sortedProducts.length).toBeGreaterThan(0);

  const prices = sortedProducts.map(
    (product: { price: number }) => Number(product.price)
  );

  // Verify ascending numerical order.
  for (let i = 1; i < prices.length; i++) {
    expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
  }

  console.log('API sorted prices:', prices);
});
