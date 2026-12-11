# Toolshop Release 2.4 – Test Plan | Mugambi M. Mundia

## 1. Scope

The purpose of testing is to verify that product search, category filtering, price filtering and sorting meet the Product Owner's requirements.

The following areas are in scope:

- Search for products by name, including partial matches anywhere in the product name.
- Verify that search is case-insensitive.
- Verify that leading and trailing spaces are ignored.
- Verify that special characters are treated as plain text and do not break the page.
- Verify that an empty search displays the full catalogue.
- Filter products by category.
- Filter products using minimum and maximum prices, including both boundary values.
- Sort products by name in ascending and descending order.
- Sort products by price in ascending and descending order across all results, not only the visible page.
- Combine search, category and price filters.
- Verify pagination when search and filters are applied.
- Compare product names and prices between the UI and API.
- Verify that searches with no matching products display a clear message rather than a blank page.
- Check search and filtering response times against the Product Owner's target of approximately 2 seconds under normal conditions.

## 2. Exclusions

The following areas are excluded because they are not part of the confirmed Release 2.4 requirements:

- **Brand filtering:** Not included in the Product Owner's requirements.
- **Eco-friendly filtering:** Outside the agreed release scope.
- **CO2 rating sorting:** Not part of the required sorting functionality.
- **Cart and checkout:** Not related to the search and filtering changes.
- **Payment processing:** Outside this release's testing scope.
- **Product creation, editing and deletion:** No source-code access or requirement to test product management.
- **Mobile and accessibility testing:** Not decided for this release by the Product Owner.

## 3. Assumptions

The Product Owner has confirmed several behaviours. The following table separates confirmed requirements from unresolved assumptions.

| ID | Assumption / requirement | Status and source |
|---|---|---|
| A01 | Product search supports partial product names anywhere in the name. | Confirmed by Product Owner. |
| A02 | Search is case-insensitive. | Confirmed by Product Owner. |
| A03 | Searching for a product that does not exist displays a clear no-results message. | Confirmed by Product Owner. |
| A04 | Minimum and maximum price boundaries are inclusive. | Confirmed by Product Owner. |
| A05 | Products outside the selected price range are excluded. | Confirmed by the price-filter requirement and to be verified through testing. |
| A06 | Selecting a parent category includes products in its subcategories. | Unconfirmed – Product Owner did not address this. |
| A07 | Search, category and price filters can be combined. | Confirmed by Product Owner. |
| A08 | Name and price sorting support ascending and descending order across all results. | Sorting directions are in the release requirements; Product Owner confirmed sorting applies to all results. |
| A09 | Applied filters remain active when navigating between result pages. | Unconfirmed – Product Owner did not address filter persistence. |
| A10 | API results can be used to cross-check product names and prices displayed in the UI. | Validation approach based on the available API. |
| A11 | Invalid price ranges, such as minimum greater than maximum, are handled clearly. | Unconfirmed – expected behaviour needs clarification. |
| A12 | Search and filtering complete within approximately 2 seconds under normal conditions. | Confirmed by Product Owner. |
| A13 | Products with identical prices do not require a specific secondary sorting order. | Temporary assumption – Product Owner has not defined a tie-break rule. |
| A14 | Maximum search input length is not defined for this release. | Unconfirmed – Product Owner did not specify a maximum. |
| A15 | A search containing only spaces is treated as an empty search and displays the full catalogue. | Temporary assumption – needs Product Owner clarification. |

Additional confirmed behaviour:

- An empty search displays the full catalogue.
- Leading and trailing spaces are ignored.
- Special characters are treated as plain text and must never break the page.

## 4. Risks

Risks ranked by likelihood and potential impact.

| Risk ID | Risk | Likelihood | Impact |
|---|---|---|---|
| R01 | Search returns products that do not match the search term. | Medium | High |
| R03 | Category filtering displays products from the wrong category. | Medium | High |
| R05 | Price filtering displays products outside the selected range. | Medium | High |
| R12 | Combining search, category and price filters returns incorrect results. | Medium | High |
| R10 | Product names or prices differ between the UI and API. | Low | High |
| R02 | Partial, differently-cased or space-padded searches fail to return matching products. | Medium | Medium |
| R04 | Selecting a parent category excludes products in its subcategories. | Medium | Medium |
| R07 | Sorting by product name or price produces an incorrect order across all results. | Medium | Medium |
| R08 | Search or filters reset unexpectedly when navigating between pages. | Medium | Medium |
| R09 | Search and filtering take longer than the approximately 2-second target. | Medium | Medium |
| R11 | The application displays a blank page instead of a clear no-results message. | Medium | Medium |
| R06 | Products at the minimum or maximum price boundaries are excluded incorrectly. | Low | Medium |

## 5. Scenarios

| ID | Scenario and steps | Expected result | Expected result source | Type | Automate |
|---|---|---|---|---|---|
| TC01 | Search using a valid product name. Compare the UI results with the API search response. | Matching products are returned and UI/API product names agree. | Product Owner + API documentation | UI/API | Yes |
| TC02 | Search using a product name that does not exist. | No matching products are returned and the UI displays a clear no-results message. | Product Owner's answers | UI/API | Yes |
| TC03 | Search using partial names, different casing, leading/trailing spaces and special characters. | Partial matches are returned regardless of casing. Leading/trailing spaces are ignored. Special characters are treated as plain text without breaking the page. | Product Owner's answers | UI/API | Yes |
| TC04 | Select a category and inspect all returned products. | Every returned product belongs to the selected category. | Release brief + API documentation | UI/API | Yes |
| TC05 | Select a parent category and check products in its subcategories. | Products from the parent category and its subcategories are included, subject to PO confirmation. | Assumption A06 | UI/API | Yes |
| TC06 | Apply a minimum and maximum price range. | All returned products fall within the selected range. | Release brief + Product Owner's answers | UI/API | Yes |
| TC07 | Test products priced exactly at the minimum and maximum values. | Products at both boundaries are included. | Product Owner's answers | UI/API | Yes |
| TC08 | Enter a minimum price greater than the maximum price. | The application handles the invalid range without returning misleading results. Exact expected behaviour requires PO clarification. | Assumption A11 | UI | Yes |
| TC09 | Sort products by name A–Z and Z–A, checking results across pages. | All results are sorted alphabetically, not only the visible page. | Release brief + Product Owner's answers | UI/API | Yes |
| TC10 | Sort products by price low-to-high and high-to-low, checking results across pages. | All results are in the correct numerical price order, not only the visible page. | Release brief + Product Owner's answers | UI/API | Yes |
| TC11 | Apply search, category and price filters together. | Every returned product satisfies all three applied conditions. | Product Owner's answers | UI/API | Yes |
| TC12 | Apply search and filters, then navigate to another results page. | Search and filters remain applied, and products on the next page still satisfy the selected conditions. | Assumption A09 | UI | Yes |
| TC13 | Compare product names and prices displayed in the UI with the API response. | Product names and prices agree between the two sources. | API documentation + validation approach | UI/API | Yes |
| TC14 | Measure the time taken for search and filtering operations under normal conditions. | Operations complete within approximately 2 seconds. | Product Owner's answers | UI/API | Yes |
| TC15 | Clear the search input and submit an empty search. | The full product catalogue is displayed. | Product Owner's answers | UI/API | Yes |
| TC16 | Enter only spaces in the search box and submit. | Assumption: the input is treated as empty and the full catalogue is displayed. Requires PO clarification. | Assumption A15 | UI/API | Yes |

**Sorting note:** Where two products have the same price, the Product Owner has not specified their relative order. The test will check numerical ordering without requiring a particular order between equal-priced products.

## 6. Test Data and Environment

**Test environment:**

- Toolshop live application: `https://practicesoftwaretesting.com`
- Toolshop API: `https://api.practicesoftware-testing.com`
- UI automation: Playwright with TypeScript.
- API testing: Playwright API request context.

**Test data required:**

- Existing product names for valid search tests.
- Partial product names and different casing.
- Product names with leading/trailing spaces in the search input.
- Special-character search terms.
- A search term with no matching product.
- An empty search input.
- Available category names and dynamically retrieved category IDs.
- Products with different prices for price filtering.
- Products at the minimum and maximum price boundaries.
- Products suitable for checking ascending and descending sorting.
- Products with identical prices to verify numerical sorting without imposing an undefined tie-break rule.



## Test Execution Results

| Test Case | Result | Observation | Evidence |
|---|---|---|---|
| TC-02 | PASS | API returned an empty product list for an unmatched search term. | API regression test |
| TC-03 | FAIL | Partial and case-insensitive search assertion failed during API testing. Further investigation required. | Playwright error context |
| TC-04 | PASS | Hammer category filtering returned matching products after catalogue loading. | CI run |
| TC-06 | PASS | API returned products within the requested price range of 1–100. | API regression test |
| TC-09 | PASS | Returned product names were in ascending alphabetical order. | API regression test |
| TC-10 | PASS | Returned product prices were in ascending numerical order. | API regression test |
