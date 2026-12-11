
import {
  test,
  expect,
  type APIRequestContext,
} from '@playwright/test';

const API_URL = 'https://api.practicesoftwaretesting.com';

type Product = {
  id: string;
  name: string;
  price: number;
};

type ProductResponse = {
  data: Product[];
};

async function getProducts(
  request: APIRequestContext,
  endpoint: string
): Promise<Product[]> {
  const response = await request.get(`${API_URL}${endpoint}`);

  expect(response.status()).toBe(200);

  const body = await response.json() as ProductResponse;

  expect(Array.isArray(body.data)).toBe(true);

  return body.data;
}

test.describe('Toolshop API regression tests', () => {

  test('TC-02 - returns no products for an unmatched search term', async ({ request }) => {
    const products = await getProducts(
      request,
      '/products/search?q=zzznomatch123'
    );

    expect(products).toHaveLength(0);
  });

  test('TC-03 - supports partial and case-insensitive search', async ({ request }) => {
    test.fail(
      true,
      'Expected failure: investigating partial and case-insensitive API search behaviour.'
    );

    const searchTerms = ['pliers', 'PLIERS', 'liers'];

    for (const term of searchTerms) {
      const products = await getProducts(
        request,
        `/products/search?q=${encodeURIComponent(term)}`
      );

      expect(products.length).toBeGreaterThan(0);

      for (const product of products) {
        expect(product.name.toLowerCase()).toContain(
          term.toLowerCase()
        );
      }

      console.log(
        `Search "${term}" returned:`,
        products.map(product => product.name)
      );
    }
  });

  test('TC-06 - returns products within the selected price range', async ({ request }) => {
    const products = await getProducts(
      request,
      '/products?between=price,1,100'
    );

    expect(products.length).toBeGreaterThan(0);

    for (const product of products) {
      expect(product.price).toBeGreaterThanOrEqual(1);
      expect(product.price).toBeLessThanOrEqual(100);
    }
  });

  test('TC-09 - sorts products by name in ascending order', async ({ request }) => {
    const products = await getProducts(
      request,
      '/products?sort=name,asc'
    );

    expect(products.length).toBeGreaterThan(0);

    const names = products.map(product => product.name.toLowerCase());

    for (let index = 1; index < names.length; index++) {
      expect(
        names[index].localeCompare(names[index - 1])
      ).toBeGreaterThanOrEqual(0);
    }
  });

  test('TC-10 - sorts products by price in ascending order', async ({ request }) => {
    const products = await getProducts(
      request,
      '/products?sort=price,asc'
    );

    expect(products.length).toBeGreaterThan(0);

    const prices = products.map(product => product.price);

    for (let index = 1; index < prices.length; index++) {
      expect(prices[index]).toBeGreaterThanOrEqual(prices[index - 1]);
    }
  });

});
