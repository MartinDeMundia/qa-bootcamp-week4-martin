# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api-search-regression.spec.ts >> Toolshop API regression tests >> TC-03 - supports partial and case-insensitive search
- Location: tests/api-search-regression.spec.ts:46:3

# Error details

```
Error: expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0
```

# Test source

```ts
  1   | 
  2   | import {
  3   |   test,
  4   |   expect,
  5   |   type APIRequestContext,
  6   | } from '@playwright/test';
  7   | 
  8   | const API_URL = 'https://api.practicesoftwaretesting.com';
  9   | 
  10  | type Product = {
  11  |   id: string;
  12  |   name: string;
  13  |   price: number;
  14  | };
  15  | 
  16  | type ProductResponse = {
  17  |   data: Product[];
  18  | };
  19  | 
  20  | async function getProducts(
  21  |   request: APIRequestContext,
  22  |   endpoint: string
  23  | ): Promise<Product[]> {
  24  |   const response = await request.get(`${API_URL}${endpoint}`);
  25  | 
  26  |   expect(response.status()).toBe(200);
  27  | 
  28  |   const body = await response.json() as ProductResponse;
  29  | 
  30  |   expect(Array.isArray(body.data)).toBe(true);
  31  | 
  32  |   return body.data;
  33  | }
  34  | 
  35  | test.describe('Toolshop API regression tests', () => {
  36  | 
  37  |   test('TC-02 - returns no products for an unmatched search term', async ({ request }) => {
  38  |     const products = await getProducts(
  39  |       request,
  40  |       '/products/search?q=zzznomatch123'
  41  |     );
  42  | 
  43  |     expect(products).toHaveLength(0);
  44  |   });
  45  | 
  46  |   test('TC-03 - supports partial and case-insensitive search', async ({ request }) => {
  47  |     test.fail(
  48  |       true,
  49  |       'Expected failure: investigating partial and case-insensitive API search behaviour.'
  50  |     );
  51  | 
  52  |     const searchTerms = ['pliers', 'PLIERS', 'liers'];
  53  | 
  54  |     for (const term of searchTerms) {
  55  |       const products = await getProducts(
  56  |         request,
  57  |         `/products/search?q=${encodeURIComponent(term)}`
  58  |       );
  59  | 
> 60  |       expect(products.length).toBeGreaterThan(0);
      |                               ^ Error: expect(received).toBeGreaterThan(expected)
  61  | 
  62  |       for (const product of products) {
  63  |         expect(product.name.toLowerCase()).toContain(
  64  |           term.toLowerCase()
  65  |         );
  66  |       }
  67  | 
  68  |       console.log(
  69  |         `Search "${term}" returned:`,
  70  |         products.map(product => product.name)
  71  |       );
  72  |     }
  73  |   });
  74  | 
  75  |   test('TC-06 - returns products within the selected price range', async ({ request }) => {
  76  |     const products = await getProducts(
  77  |       request,
  78  |       '/products?between=price,1,100'
  79  |     );
  80  | 
  81  |     expect(products.length).toBeGreaterThan(0);
  82  | 
  83  |     for (const product of products) {
  84  |       expect(product.price).toBeGreaterThanOrEqual(1);
  85  |       expect(product.price).toBeLessThanOrEqual(100);
  86  |     }
  87  |   });
  88  | 
  89  |   test('TC-09 - sorts products by name in ascending order', async ({ request }) => {
  90  |     const products = await getProducts(
  91  |       request,
  92  |       '/products?sort=name,asc'
  93  |     );
  94  | 
  95  |     expect(products.length).toBeGreaterThan(0);
  96  | 
  97  |     const names = products.map(product => product.name.toLowerCase());
  98  | 
  99  |     for (let index = 1; index < names.length; index++) {
  100 |       expect(
  101 |         names[index].localeCompare(names[index - 1])
  102 |       ).toBeGreaterThanOrEqual(0);
  103 |     }
  104 |   });
  105 | 
  106 |   test('TC-10 - sorts products by price in ascending order', async ({ request }) => {
  107 |     const products = await getProducts(
  108 |       request,
  109 |       '/products?sort=price,asc'
  110 |     );
  111 | 
  112 |     expect(products.length).toBeGreaterThan(0);
  113 | 
  114 |     const prices = products.map(product => product.price);
  115 | 
  116 |     for (let index = 1; index < prices.length; index++) {
  117 |       expect(prices[index]).toBeGreaterThanOrEqual(prices[index - 1]);
  118 |     }
  119 |   });
  120 | 
  121 | });
  122 | 
```