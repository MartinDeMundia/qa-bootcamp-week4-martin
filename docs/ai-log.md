# AI Usage Log – Toolshop Release 2.4

## Prompts Used

| Area | Prompt used | Purpose |
|---|---|---|
| Test planning | "Review these Release 2.4 requirements and help me identify test scenarios for product search, category filtering, price filtering and sorting." | To identify relevant scenarios for the test plan. |
| Search testing | "How can I test case-insensitive and partial product-name search using Playwright API requests?" | To understand how to validate search behaviour. |
| Price filtering | "Help me write an assertion to confirm that all returned product prices are within the selected minimum and maximum values." | To validate price filtering and inclusive boundaries. |
| Sorting | "How can I verify that product prices are sorted numerically in ascending order without hardcoding product IDs or catalogue counts?" | To make sorting assertions reliable. |
| Category filtering | "My category-filter test passes, but what additional assertion can confirm that every returned product belongs to the selected category?" | To improve the strength of the category test. |
| Debugging | "Here is my Playwright terminal output. Help me understand why this assertion is failing and what I should inspect next." | To investigate test failures. |
| API regression | "Review this Playwright API test and identify any gaps in the response validation or expected results." | To review API test coverage. |
| CI configuration | "Review this GitHub Actions workflow for a TypeScript Playwright project. Check whether the dependency installation and browser setup are correct." | To check the CI configuration. |
| Documentation | "Help me make this test plan and release recommendation clear, technical and consistent with the test results I have recorded." | To improve the project documentation. |

