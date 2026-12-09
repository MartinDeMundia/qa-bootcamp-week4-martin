# Toolshop Release 2.4 – Test Plan

## 1. Objective
Verify that product search, category filtering, price filtering and sorting work as expected before recommending whether release 2.4 should ship.

## 2. Scope
Testing will cover:

- Product search by name.
- Category filtering.
- Minimum and maximum price filtering.
- Sorting by product name and price.
- Combining search and filters.
- Pagination and filter behaviour.
- UI/API result consistency.
- Search and filter response time.
- No-results behaviour.

## 3. Exclusions
The following are outside the Product Owner's stated requirements:

- Brand filtering.
- Eco-friendly filtering.
- CO2 rating sorting.
- Cart, checkout and payment.
- Product creation, editing and deletion.

## 4. Test Approach
- **UI:** Use Playwright with TypeScript to test search, filters, sorting and pagination.
- **API:** Use Playwright API requests to validate search, filtering and sorting responses.
- **Data validation:** Compare product names and prices displayed in the UI against API responses.
- **Regression:** Re-run relevant tests after identifying defects.

The live Toolshop application will be used as the available test environment. The results will represent release 2.4 only if the live version matches the release candidate.

## 5. Initial Test Scenarios

| ID | Scenario | Expected result source |
|---|---|---|
| TS01 | Search using a product name | Product Owner brief |
| TS02 | Search using a partial name | Assumption – confirm with PO |
| TS03 | Filter products by category | Product Owner brief |
| TS04 | Filter products by minimum and maximum price | Product Owner brief |
| TS05 | Sort products by name ascending and descending | Product Owner brief |
| TS06 | Sort products by price ascending and descending | Product Owner brief |
| TS07 | Combine search, category and price filters | Assumption – confirm with PO |
| TS08 | Compare UI results against API results | Assumption – confirm with PO |
| TS09 | Navigate pages while filters are applied | Assumption – confirm with PO |
| TS10 | Search for a product with no matching results | Assumption – confirm with PO |

## 6. Assumptions and Open Questions
- Is search case-insensitive?
- Does partial-name search work?
- Are minimum and maximum price values inclusive?
- Can shoppers combine multiple filters?
- Should filters remain applied when navigating pages?
- What is the acceptable response time?
- What message should appear when there are no matching products?

These points require Product Owner confirmation.

## 7. Test Environment
- Toolshop live UI.
- Toolshop API: `https://api.practicesoftware-testing.com`
- API documentation: OpenAPI 3.2.
- Automation: Playwright with TypeScript.

## 8. Risks
The highest-priority risks are incorrect search results, incorrect category and price filtering, combined-filter failures, and differences between UI and API data.

## 9. Release Recommendation
The final recommendation will be **Ship**, **Hold**, or **Ship with known risks**, based on test results, defect severity and outstanding risks.