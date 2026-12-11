# Toolshop Release 2.4 – Test Plan | Mugambi M. Mundia

## 1. Scope

The purpose of this test plan is to verify the Toolshop Release 2.4 product search, category filtering, price filtering and sorting functionality.

The testing focuses on:

- Searching for products by name.
- Filtering products by category.
- Filtering products using minimum and maximum prices.
- Sorting products by name and price.
- Combining search and filters.
- Checking that results are accurate and understandable.

Application under test:

- UI: https://practicesoftwaretesting.com/
- API: https://api.practicesoftwaretesting.com

## 2. Requirements and expected behaviour

The following expectations were confirmed by the Product Owner:

- Search is case-insensitive.
- Partial product-name matches are supported anywhere in the name.
- An empty search displays the full catalogue.
- Leading and trailing spaces are ignored.
- Special characters are treated as plain text and must not break the page.
- Price-range boundaries are inclusive.
- Search, category and price filters can be combined.
- Sorting applies to all results, not only the visible page.
- A search with no results displays a clear message rather than a blank page.
- Search and filter operations should take approximately two seconds or less under normal conditions.

Equal-price sort order, parent-category behaviour, invalid price ranges, whitespace-only search and maximum search length remain unresolved.

## 3. Test scenarios and execution status

| ID | Test scenario | Planned approach | Current status |
|---|---|---|---|
| TC-01 | Search for a valid product and compare UI/API results | UI and API | Partially automated; combined UI test skipped with `test.fixme()` |
| TC-02 | Search for a non-existent product | API | Automated – passed |
| TC-03 | Verify partial and case-insensitive search | API | Automated – expected failure under investigation |
| TC-04 | Filter products by selected category | UI | Automated – limited assertion |
| TC-05 | Verify parent category includes subcategories | UI/API | Not done |
| TC-06 | Filter products within a minimum and maximum price | API | Automated – passed |
| TC-07 | Verify minimum and maximum price boundaries are inclusive | API | Not done |
| TC-08 | Verify handling of minimum price greater than maximum price | UI/API | Not done |
| TC-09 | Sort products by name in ascending and descending order | API | Partially automated – ascending only, returned page |
| TC-10 | Sort products by price in ascending and descending order | API | Partially automated – ascending only, returned page |
| TC-11 | Combine search, category and price filters | UI/API | Not done |
| TC-12 | Verify filters persist across pagination | UI | Not done |
| TC-13 | Compare product names and prices between UI and API | UI/API | Not done |
| TC-14 | Verify search/filter response time against the approximately two-second target | UI/API | Not done; no timing evidence recorded |
| TC-15 | Verify an empty search displays the full catalogue | UI/API | Not done |
| TC-16 | Verify whitespace-only search behaviour | UI/API | Not done; expected behaviour requires clarification |

## 4. Automated test files

The following files contain the current automated coverage:

| File | Coverage |
|---|---|
| `tests/api-search-filter-sort.spec.ts` | API search, price-range filtering and ascending price sort, tested independently |
| `tests/api-search-regression.spec.ts` | TC-02, TC-03, TC-06, TC-09 and TC-10 |
| `tests/category_filter.spec.ts` | TC-04 category-filter interaction |
| `tests/ui-search-filter-sort.spec.ts` | TC-01 combined UI scenario, currently marked with `test.fixme()` |

## 5. Execution results

The latest reported API regression run produced:

| Test | Result |
|---|---|
| TC-02 | Passed |
| TC-03 | Expected failure |
| TC-06 | Passed |
| TC-09 | Passed |
| TC-10 | Passed |

TC-03 uses Playwright `test.fail()`. Its expected failure is not yet classified as a confirmed application defect.

TC-04 passed in the earlier local execution, but its current assertion only verifies that the product list changes and is non-empty. It does not confirm category membership for every product.

TC-01 remains skipped using `test.fixme()`.

No manual test executions have been recorded in this plan.

## 6. Known issues and limitations

### TC-03 – Partial and case-insensitive search

The API returned four products for both `pliers` and `PLIERS`. The response for `liers` has not yet been captured.

Further investigation is required before confirming an application defect.

### TC-01 – Combined UI search, price range and sort

The combined UI test is incomplete and marked with `test.fixme()`. It is not counted as a passing test.

### Category filtering

The current category test does not assert that every returned product belongs to the selected category.

### Sorting

TC-09 and TC-10 validate the order of the products in the returned API response. They do not yet prove sorting across all pages of the catalogue.

## 7. Test execution commands

From the project root:

```bash
npm ci
npx playwright install chromium
npx playwright test
```

To run only the API regression tests:

```bash
npx playwright test tests/api-search-regression.spec.ts --reporter=list
```

## 8. Completion summary

The current suite provides automated coverage for selected API search, price filtering, sorting and UI category-filter scenarios.

TC-01 remains skipped, TC-03 remains under investigation, and several planned scenarios have not been implemented. These limitations are recorded rather than reported as completed coverage.
