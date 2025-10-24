# Homestory Playwright Automation Tests

This project contains **end-to-end tests** for the Homestory platform, built with **Playwright** and **TypeScript** and structured with the Page Object Model (POM) design pattern.
It validates core search functionalities such as filtering by price, location, and verifying results dynamically.

├── helpers/
│   └── SearchPageHelper.ts               # Helper methods for test workflows
├── pages/
│   └── SearchPage.ts                     # Page object for search page actions
├── test-data/
│   └── SearchTestData.ts                 # Centralized test data
├── utils/
│   ├── base-actions.ts                   # Reusable action methods
│   └── action-wrapper.ts                 # Error handling utility
├── tests/
│   ├── search-verification-test.spec.ts  # Location search tests
│   └── search-price-filter.spec.ts       # Price filter tests
├── README.md                             # Project documentation
├── package.json                          # Project dependencies and scripts
├── playwright.config.ts                  # Playwright configuration

---

⚙️ Installation

### 1. Clone the repository

git clone https://github.com/Luka-Randjelovic/homestory-playwright-tests.git
cd homestory-playwright-tests

2. Install dependencies
npm install

3. Install Playwright browsers
npx playwright install

4. Run the tests
npx playwright test

5. View the test report
npx playwright show-report

Running Notes
- Tests are configured in playwright.config.ts
- Screenshots, videos, and traces are captured on failure via action-wrapper.ts.
- Test data is managed in test-data/SearchTestData.ts.

Tests Includes
- search-verification-test.spec.ts - Test 1: Location Search Verification - Verifies that searching for a specific city returns listings with correct locations.
- price-range-test.spec.ts - Test 2: Price Filter Functionality - Includes 8 tests covering various price filter scenarios (positive and negative cases).
