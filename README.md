# Toolshop Release 2.4 – QA Bootcamp Capstone | Mugambi M. Mundia

## Project overview

This repository contains Playwright TypeScript tests for the Toolshop Release 2.4 search, filtering and sorting functionality.

The tests use the live application and API:

- UI: https://practicesoftwaretesting.com/
- API: https://api.practicesoftwaretesting.com

## How to run the tests

Run these three commands from the project root:

```bash
npm ci
npx playwright install chromium
npx playwright test
```

To run the API regression tests only:

```bash
npx playwright test tests/api-search-regression.spec.ts --reporter=list
```

## Automated coverage

| Scenario | Coverage |
|---|---|
| TC-02 – Search for a non-existent product | Automated |
| TC-03 – Partial and case-insensitive search | Automated; expected failure under investigation |
| TC-04 – Filter products by category | Automated; limited assertion |
| TC-06 – Filter products by price range | Automated |
| TC-09 – Sort products by name ascending | Automated; returned API page only |
| TC-10 – Sort products by price ascending | Automated; returned API page only |

The API search, price-filter and price-sort checks in `api-search-filter-sort.spec.ts` also exercise these endpoints independently:

- `GET /products/search?q=pliers`
- `GET /products?between=price,1,100`
- `GET /products?sort=price,asc`

These checks do not verify that search, price filtering and sorting work together in a single request.

## Skipped and incomplete coverage

- **TC-01 – Combined UI search, price range and ascending sort:** marked with `test.fixme()` because the UI test is incomplete.
- **TC-04 – Category filtering:** verifies that the product list changes and remains non-empty. It does not yet verify that every returned product belongs to the selected category.
- **TC-09 and TC-10:** verify ordering of the products returned by the API request. They do not verify sorting across every catalogue page.
- Parent-category filtering, price-boundary checks, invalid price ranges, combined filters, pagination persistence, UI/API comparison, response-time checks, empty-search behaviour and whitespace-only search have not been completed.

No scenarios are being reported as manually passed because no manual execution evidence has been recorded.

## Current execution results

The latest API regression run reported:

- TC-02: passed.
- TC-03: expected failure.
- TC-06: passed.
- TC-09: passed.
- TC-10: passed.

Playwright displayed `5 passed` because TC-03 is marked as an expected failure using `test.fail()`. It should not be interpreted as five tests passing their assertions.

## Known issues and investigations

### TC-03 – Partial and case-insensitive search

The test is marked with `test.fail()` while API search behaviour is investigated.

Observed results:

- `pliers` returned four products.
- `PLIERS` returned the same four products.
- The `liers` response has not yet been captured.

The failure has not been confirmed as an application defect. The actual response for `liers` must be inspected before assigning a root cause.

### TC-01 – Combined UI search and filtering

The UI test remains marked with `test.fixme()` because the combined search, price-range and ascending-sort scenario is unfinished. It is excluded from normal passing test coverage.

## Limitations

- Tests use the live Toolshop API, so catalogue data may change.
- Some API sorting assertions cover only the returned page.
- Combined search, category and price-filter behaviour is not fully covered.
- Mobile and accessibility testing are outside the current completed scope.
