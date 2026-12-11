# Toolshop Release 2.4 – Test Plan

## 1. Scope

The purpose of testing is to verify that the product search, category filtering, price filtering and sorting features meet the Product Owner's requirements.

The following areas are in scope:

- Search for products by name.
- Filter products by category.
- Filter products using minimum and maximum prices.
- Sort products by name in ascending and descending order.
- Sort products by price in ascending and descending order.
- Combine search, category and price filters.
- Verify pagination when search and filters are applied.
- Compare product names and prices between the UI and API.
- Verify how the application handles searches with no matching products.
- Check search and filtering response times against a target agreed with the Product Owner.

## 2. Exclusions

The following areas are excluded because they are not part of the stated release 2.4 requirements:

- **Brand filtering:** Not included in the Product Owner's requirements.
- **Eco-friendly filtering:** Outside the agreed release scope.
- **CO2 rating sorting:** Not part of the required sorting functionality.
- **Cart and checkout:** Not related to the search and filtering changes.
- **Payment processing:** Outside this release's testing scope.
- **Product creation, editing and deletion:** No source-code access or requirement to test product management.

## 3. Assumptions

The following assumptions will be used until the Product Owner confirms the expected behaviour:

| ID | Assumption |
|---|---|
| A01 | Product search supports partial product names. |
| A02 | Search is case-insensitive. |
| A03 | Searching for a product that does not exist displays a clear no-results message. |
| A04 | Minimum and maximum price boundaries are inclusive. |
| A05 | Products outside the selected price range are excluded. |
| A06 | Parent category selection includes products in its subcategories. |
| A07 | Search, category and price filters can be combined. |
| A08 | Name and price sorting support both ascending and descending order. |
| A09 | Applied filters remain active when navigating between result pages. |
| A10 | API results can be used to cross-check product names and prices displayed in the UI. |
| A11 | Invalid price ranges, such as minimum greater than maximum, should be handled clearly. |
| A12 | The Product Owner will confirm the acceptable response-time target. |

## 4. Risks

Risks ranked from highest to lowest priority based on likelihood and potential impact.

| Risk ID | Risk | Likelihood | Impact |
|---|---|---|---|
| R01 | Search returns products that do not match the search term. | Medium | High |
| R03 | Category filtering displays products from the wrong category. | Medium | High |
| R05 | Price filtering displays products outside the selected range. | Medium | High |
| R12 | Combining search, category and price filters returns incorrect results. | Medium | High |
| R10 | Product names or prices differ between the UI and API. | Low | High |
| R02 | Partial or differently-cased searches fail to find matching products. | Medium | Medium |
| R04 | Selecting a parent category excludes products in its subcategories. | Medium | Medium |
| R07 | Sorting by product name or price produces an incorrect order. | Medium | Medium |
| R08 | Search or filters reset unexpectedly when navigating pages. | Medium | Medium |
| R09 | Search and filtering take too long to return results. | Medium | Medium |
| R11 | The application does not clearly communicate when there are no results. | Medium | Medium |
| R06 | Products at the minimum or maximum price boundaries are excluded incorrectly. | Low | Medium |

## 5. Scenarios


| ID | Scenario and steps | Expected result | Expected result source | Type | Automate |
|---|---|---|---|---|---|
| TC01 | Search using a valid product name. Compare the UI results with the API search response. | Results contain products matching the search term. UI and API product names agree. | Brief + API documentation | UI/API | Yes |
| TC02 | Search using a product name that does not exist. | No matching products are returned and the UI displays a clear message. | Assumption A03 | UI/API | Yes |
| TC03 | Search using partial names and different letter casing. | Matching products are returned regardless of case, including partial matches. | Assumptions A01 and A02 | UI/API | Yes |
| TC04 | Select a category and inspect all returned products. | Every returned product belongs to the selected category. | Brief + API documentation | UI/API | Yes |
| TC05 | Select a parent category and check products in its subcategories. | Products from the parent category and its subcategories are included. | Assumption A06 | UI/API | Yes |
| TC06 | Apply a minimum and maximum price range. | All returned products fall within the selected price range. | Brief + API documentation | UI/API | Yes |
| TC07 | Test products priced exactly at the minimum and maximum values. | Products at both boundaries are included. | Assumption A04 | UI/API | Yes |
| TC08 | Enter a minimum price greater than the maximum price. | The application handles the invalid range clearly without returning misleading results. | Assumption A11 | UI | Yes |
| TC09 | Sort products by name A–Z and Z–A. | Products appear in the correct alphabetical order. | Brief + API documentation | UI/API | Yes |
| TC10 | Sort products by price low-to-high and high-to-low. | Products appear in the correct numerical price order. | Brief + API documentation | UI/API | Yes |
| TC11 | Apply search, category and price filters together. | Every returned product satisfies all applied conditions. | Assumption A07 | UI/API | Yes |
| TC12 | Apply search and filters, then navigate to another results page. | The selected search and filters remain applied, and results continue to meet the criteria. | Assumption A09 | UI | Yes |
| TC13 | Compare product names and prices displayed in the UI with the API response. | Product names and prices agree between the two sources. | Assumption A10 | UI/API | Yes |
| TC14 | Measure the time taken for search and filtering operations. | Response time meets the target agreed with the Product Owner. | Product Owner answer pending | UI/API | After target confirmation |


## 6. Test Data and Environment

**Test environment:**

- Toolshop live application: `https://practicesoftwaretesting.com`
- Toolshop API: `https://api.practicesoftware-testing.com`
- UI automation: Playwright with TypeScript.
- API testing: Playwright API request context.

**Test data required:**

- Existing product names for valid search tests.
- Partial and differently-cased product names.
- A search term with no matching product.
- Available category names and dynamically retrieved category IDs.
- Products with different prices for price filtering.
- Products at or around selected price boundaries.
- Products suitable for checking ascending and descending sorting.

The catalogue may change during the week, so test data will be retrieved dynamically from the API rather than relying on fixed product counts or IDs.

**Environment limitation:**

The live application is being used because a separate release candidate and source code are not available. The final recommendation will therefore be conditional on confirmation that the live version represents release 2.4.





