## UI Automation Tests

The UI tests use Playwright with TypeScript and the Page Object Model to verify key Toolshop shopping features.

### Test Coverage

| Test ID | Test Scenario | What is Verified |
|---|---|---|
| TC-04 | Category filtering | Selecting a product category filters the displayed catalogue. |
| TC-01 | Combined search, price filtering and sorting | Searching for Pliers, applying an inclusive price range and selecting ascending price order. |

### TC-04 – Category Filtering

**Test file:** `tests/category_filter.spec.ts`

This test checks that selecting a product category updates the displayed products. It uses Playwright locators to interact with the category filter and inspect the resulting product list.

### TC-01 – Combined Search, Price Filtering and Sorting

**Test file:** `tests/ui-search-filter-sort.spec.ts`

This test covers three operations in one scenario:

- Search for products containing `Pliers`, without depending on letter casing.
- Apply an inclusive price range from 1 to 100.
- Select `Price (Low - High)` and verify that displayed prices are in ascending numerical order.

**Expected result:** Every displayed product should match the search term, fall within the selected price range and appear in ascending price order.

**Expected-result sources:**
- Toolshop Release 2.4 test brief.
- Product Owner clarifications on search, combined filters and inclusive price boundaries.

### Page Object

Shared page interactions and product-reading methods are maintained in:

`pages/HomePage.ts`

### Running the UI Tests

Run both tests individually:

```bash
npx playwright test tests/category_filter.spec.ts
npx playwright test tests/ui-search-filter-sort.spec.ts
```

Run the complete Playwright suite:

```bash
npx playwright test
```

### Test Evidence

Playwright execution reports and screenshots are stored in:

`test-results/`

Test failures are investigated to determine whether they originate from the application, automation code or test environment before being classified as product defects.