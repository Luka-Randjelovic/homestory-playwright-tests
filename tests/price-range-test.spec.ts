import { test } from '@playwright/test';
import { SearchPageHelper } from '../helpers/SearchPageHelper';
import { SearchTestData } from '../test-data/SearchTestData';

test.beforeEach('Open homestory search page and waiting for DOM to load', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('domcontentloaded')
})

test.describe('Search test with Price filter', () => {
    test('1. Search with Minimum price filter and verify results', async ({ page }) => {
        const onSearchHelper = new SearchPageHelper(page)
        await onSearchHelper.performSearchWithPriceFilterMoreThan(
            SearchTestData.location, 
            SearchTestData.minPrice, 
            SearchTestData.sortLowToHigh)
    })
    test('2. Search with price range filters (from-to) and verify results', async ({ page }) => {
        const onSearchHelper = new SearchPageHelper(page)
        await onSearchHelper.performSearchWithPriceRange(
            SearchTestData.location, 
            SearchTestData.minPrice, 
            SearchTestData.maxPrice, 
            SearchTestData.sortLowToHigh, 
            SearchTestData.sortHighToLow)
    })
    test('3. Search with maximum price filter and verify results', async ({ page }) => {
        const onSearchHelper = new SearchPageHelper(page)
        await onSearchHelper.performSearchWithPriceFilterLessThan(
            SearchTestData.location, 
            SearchTestData.maxPrice2, 
            SearchTestData.sortHighToLow)
    })    
    test('4. Search with equal min and max price range and verify results', async ({ page }) => {
        const onSearchHelper = new SearchPageHelper(page)
        await onSearchHelper.performSearchWithEqualPrices(
            SearchTestData.location, 
            SearchTestData.price3M, 
            SearchTestData.price3M)
    })
    test('5. Search with price filter then update price filter range manually', async ({ page }) => {
        const onSearchHelper = new SearchPageHelper(page)
        await onSearchHelper.performSearchWithPriceRangeThenUpdatePriceFilter(
            SearchTestData.location, 
            SearchTestData.minPrice, 
            SearchTestData.maxPrice, 
            SearchTestData.sortLowToHigh, 
            SearchTestData.price1M, 
            SearchTestData.price2M)
    })
    test('6. Negative test - Search with invalid price range (min > max)', async ({ page }) => {
        const onSearchHelper = new SearchPageHelper(page)
        await onSearchHelper.performSearchWithInavlidPriceRange(
            SearchTestData.location, 
            SearchTestData.price2M, 
            SearchTestData.price1M)
    })
    test('7. Negative test - Search with max price below minimum listing price', async ({ page }) => {
        const onSearchHelper = new SearchPageHelper(page)
        await onSearchHelper.performSearchWithMaxPriceBelowListingPrice(
            SearchTestData.location, 
            SearchTestData.priceBelowMinimum)
    })
    test('8. Negative test - Search with min price above maximum listing price', async ({ page }) => {
        const onSearchHelper = new SearchPageHelper(page)
        await onSearchHelper.performSearchWithMinPriceAboveListingPrice(
            SearchTestData.location, 
            SearchTestData.priceAboveMaximum)
    })
})