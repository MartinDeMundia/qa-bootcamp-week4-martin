# Toolshop Release 2.4 – Release Recommendation | Mugambi M. Mundia

## Recommendation: HOLD

I recommend holding the Toolshop Release 2.4 release until the outstanding search and filtering behaviour is verified.

The current test results provide some confidence in the individual API operations, but they do not provide enough evidence to confirm that all the Product Owner's requirements have been met.

## 1. Testing evidence

I implemented Playwright TypeScript regression tests covering API search, price filtering, sorting and UI category filtering.

The latest API regression execution reported:

- TC-02: unmatched search returned no products – passed.
- TC-03: partial and case-insensitive search – expected failure under investigation.
- TC-06: price-range filtering between 1 and 100 – passed.
- TC-09: ascending product-name sorting – passed.
- TC-10: ascending price sorting – passed.

For TC-03, searches for `pliers` and `PLIERS` returned the same four products:

- Combination Pliers
- Pliers
- Long Nose Pliers
- Slip Joint Pliers

The response for `liers` has not yet been captured, so I cannot confirm whether partial matching behaves as required.

The TC-04 category-filter test also passed in an earlier local run. However, it currently checks that the product list changes and remains non-empty; it does not verify that every returned product belongs to the selected category.

## 2. Release criteria assessment

Some individual API checks passed, including unmatched search, price filtering and ascending sorting.

However, the following release criteria remain unverified:

- Partial-name matching against all required search cases.
- Combined search, category and price filtering.
- Inclusive minimum and maximum price boundaries.
- Sorting across all catalogue pages.
- Clear no-results messaging in the UI.
- Search and filter response time against the approximately two-second target.

The combined UI search, price-range and sorting test (TC-01) remains skipped using `test.fixme()`.

## 3. Biggest remaining risk

The biggest risk is that individual search, filtering and sorting operations may work independently but fail when shoppers use them together.

This matters because the Product Owner explicitly confirmed that search, category and price filters must be combinable.

The current API tests exercise these operations independently. They do not yet prove that the combined shopper workflow produces the correct results.

## 4. What would change my recommendation?

I would reconsider the HOLD recommendation after:

1. Capturing and verifying the actual `liers` API response against the partial-search requirement.
2. Completing the combined search, category and price-filter regression scenario.
3. Verifying that every filtered result satisfies the selected category and price conditions.
4. Testing sorting across all result pages.
5. Recording response-time measurements and checking them against the agreed target.
6. Confirming that the UI displays a clear message when no products match.

Once these checks are complete and any confirmed release-blocking defects are resolved, I can reassess the release recommendation.

## 5. Conclusion

The current automated tests provide useful regression coverage, but passing individual API checks is not enough to demonstrate that the full Release 2.4 shopper workflow is ready.

My recommendation is to HOLD pending verification of the outstanding release criteria.
