import { test } from '@playwright/test';
import { SearchPageHelper } from '../helpers/SearchPageHelper';
import { SearchTestData } from '../test-data/SearchTestData';

test.beforeEach('Open homestory search page and waiting for dom to load', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('domcontentloaded')
})

test.describe('Search Verification test', () => {
    test('Search Houston area and verify results', async ({ page }) => {
        const searchHelper = new SearchPageHelper(page)
        await searchHelper.performSearchAndValidateResults(
            SearchTestData.location,
            SearchTestData.expectedLocation)
    })
})