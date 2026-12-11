# Toolshop Release 2.4 – QA Release Recommendation | Mugambi M. Mundia

## 1. Recommendation

**Recommendation: HOLD**

I recommend holding Release 2.4 until the combined search and filtering workflow is verified and the outstanding release criteria have sufficient test evidence.

Some individual API checks passed, but the current results do not demonstrate that the complete search, category, price-filtering and sorting workflow works as required.

## 2. Evidence reviewed

| Area | Current evidence | Assessment |
|---|---|---|
| No-results API search (TC-02) | [API regression test](https://github.com/MartinDeMundia/qa-bootcamp-week4-martin/blob/week4-day19/tests/api-search-regression.spec.ts) | Passed. The API returned no products for the unmatched search term. The UI no-results message has not been verified. |
| Partial and case-insensitive search (TC-03) | [API regression test](https://github.com/MartinDeMundia/qa-bootcamp-week4-martin/blob/week4-day19/tests/api-search-regression.spec.ts) | Under investigation. The `pliers` and `PLIERS` queries returned matching products. The `liers` result still needs to be captured. This is not yet a confirmed defect. |
| Category filtering (TC-04) | [Category filter test](https://github.com/MartinDeMundia/qa-bootcamp-week4-martin/blob/week4-day19/tests/category_filter.spec.ts) | Passed its current limited assertion: the product list changed and remained non-empty. It does not yet prove every returned product belongs to the selected category. |
| Price filtering (TC-06) | [API regression test](https://github.com/MartinDeMundia/qa-bootcamp-week4-martin/blob/week4-day19/tests/api-search-regression.spec.ts) | Passed for the tested range of 1–100. Exact minimum and maximum boundary cases have not been independently verified. |
| Name sorting (TC-09) | [API regression test](https://github.com/MartinDeMundia/qa-bootcamp-week4-martin/blob/week4-day19/tests/api-search-regression.spec.ts) | Ascending order check passed for the returned API page. Descending order and sorting across all pages remain unverified. |
| Price sorting (TC-10) | [API regression test](https://github.com/MartinDeMundia/qa-bootcamp-week4-martin/blob/week4-day19/tests/api-search-regression.spec.ts) | Ascending numerical order check passed for the returned API page. Descending order and sorting across all pages remain unverified. |
| Combined UI search and filtering (TC-01) | [UI search/filter/sort test](https://github.com/MartinDeMundia/qa-bootcamp-week4-martin/blob/week4-day19/tests/ui-search-filter-sort.spec.ts) | Not verified. The test is marked `test.fixme()` and was skipped. |

## 3. Main release risks

1. **Combined filtering is not verified.** The Product Owner confirmed that search, category and price filters must work together. The current API checks exercise these operations independently, while the combined UI test is skipped.
2. **Partial search remains unresolved.** The current evidence confirms matching results for `pliers` and `PLIERS`, but does not establish whether an internal partial match such as `liers` works.
3. **Sorting coverage is incomplete.** The API checks validate the returned page. They do not establish that sorting is correct across the entire catalogue or in both directions.
4. **Some UI assertions are limited.** The category test confirms that results change, but does not validate the category membership of every returned product.

## 4. Release criteria still requiring evidence

The following checks should be completed before changing the recommendation:

- Capture the API response for `liers` and establish whether partial matching works as specified.
- Complete the combined search, category and price-filter UI test.
- Verify that every category-filtered result belongs to the selected category.
- Test the exact minimum and maximum price boundaries.
- Verify ascending and descending sorting across all result pages.
- Verify the UI displays a clear no-results message.
- Measure search and filtering response times against the Product Owner's approximately two-second target.

The full scenario list and expected results are recorded in the [Release 2.4 test plan](https://github.com/MartinDeMundia/qa-bootcamp-week4-martin/blob/week4-day19/docs/test-plan.md).

## 5. What would change the recommendation?

I would reconsider the HOLD recommendation after the outstanding checks have been executed, failures have been investigated, and the results are supported by test output or CI evidence.

Any confirmed defects should be documented separately with reproduction steps and supporting evidence. TC-03 should not be reported as a confirmed defect until its outstanding result has been captured and assessed.

## 6. Conclusion

The current API results provide useful coverage of individual search, price-filtering and sorting operations. However, the combined workflow and several important release criteria remain unverified.

For that reason, I recommend **HOLD** rather than approving Release 2.4 based on incomplete test coverage.