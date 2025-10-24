import  { test, Page } from "@playwright/test";
import { SearchPage } from "../pages/SearchPage";


export class SearchPageHelper {
    readonly searchPage: SearchPage
    readonly page: Page

    constructor(page: Page) {
        this.page = page
        this.searchPage = new SearchPage(page)
    }

    /**
     * This method Performs search for a location and validates the results.
     * @param location - The location to search for.
     * @param expectedLocation - The expected location in the results.
     */
    async performSearchAndValidateResults(location: string,expectedLocation: string){
        await this.searchPage.clickOnClearBtn()
        await this.searchPage.fillSearchBar(location)
        await this.searchPage.selectCityOption(location)
        await this.searchPage.verifyListingsLocation(expectedLocation)
    }

    /**
     * This method Performs search for a location, filters price with one parameter - more than, and validates results.
     * @param location - The location to search for.
     * @param price - Minimum price filter range.
     * @param sortOption - sort all listings from Price: Low to High to check results
     */
    async performSearchWithPriceFilterMoreThan(location: string,price: string, lowToHighSort: string){
        const minPrice = this.searchPage.parsePrice(price)
        await this.searchPage.clickOnClearBtn()
        await this.searchPage.fillSearchBar(location)
        await this.searchPage.selectCityOption(location)
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMinValueDropDown()
        await this.searchPage.selectPriceOption(price)
        await this.searchPage.selectSortOption(lowToHighSort)
        await this.searchPage.verifyListingsPrice(minPrice);
    }

    /**
     * This method Performs search for a location, filters price range - between, and validates results.
     * @param location - The location to search for.
     * @param price1 - Minimum price filter range.
     * @param price2 - Maximum price filter range.
     * @param lowToHighSort - sort all listings from Price: Low to High to check results
     * @param highToLowSort - sort all listings from Price: High to Low to check results
     */
    async performSearchWithPriceRange(location: string,price1: string, price2: string, lowToHighSort: string, highToLowSort: string){
        const minPrice = this.searchPage.parsePrice(price1)
        const maxPrice = this.searchPage.parsePrice(price2);
        await this.searchPage.clickOnClearBtn()
        await this.searchPage.fillSearchBar(location)
        await this.searchPage.selectCityOption(location)
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMinValueDropDown()
        await this.searchPage.selectPriceOption(price1)
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMaxvalueDropDown()
        await this.searchPage.selectPriceOption(price2)
        await this.searchPage.selectSortOption(lowToHighSort)
        await this.searchPage.verifyListingsPrice(minPrice, maxPrice);
        await this.searchPage.selectSortOption(highToLowSort);
        await this.searchPage.verifyListingsPrice(minPrice, maxPrice);
    }

    /**
     * This method Performs search for a location, filters price with one parameter - less than, and validates results.
     * @param location - The location to search for.
     * @param price2 - Maximum price filter range.
     * @param highToLowSort - sort all listings from Price: High to Low to check results
     */
    async performSearchWithPriceFilterLessThan(location: string, price2: string, highToLowSort: string){
        const maxPrice = this.searchPage.parsePrice(price2);
        await this.searchPage.clickOnClearBtn()
        await this.searchPage.fillSearchBar(location)
        await this.searchPage.selectCityOption(location)
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMaxvalueDropDown()
        await this.searchPage.selectPriceOption(price2)
        await this.searchPage.selectSortOption(highToLowSort);
        await this.searchPage.verifyListingsPrice(0, maxPrice);
    }

    /**
     * This method Performs search for a location, filters minimum and maximum prices as the same numbers, and validates results.
     * @param location - The location to search for.
     * @param price1 - Minimum price filter range.
     * @param price2 - Maximum price filter range.
     */
    async performSearchWithEqualPrices(location: string, price1: string, price2: string){
        const minPrice = this.searchPage.parsePrice(price1)
        const maxPrice = this.searchPage.parsePrice(price2);
        await this.searchPage.clickOnClearBtn()
        await this.searchPage.fillSearchBar(location)
        await this.searchPage.selectCityOption(location)
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMinValueDropDown()
        await this.searchPage.setMinPrice(price1)
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMaxvalueDropDown()
        await this.searchPage.setMaxPrice(price2)
        await this.searchPage.verifyListingsPrice(minPrice, maxPrice);
    }

    /**
     * This method Performs search for a location, filters invalid price range (Min Price > Max Price), and validates results.
     * @param location - The location to search for.
     * @param price1 - Minimum price filter range.
     * @param price2 - Maximum price filter range.
     */
    async performSearchWithInavlidPriceRange(location: string, price1: string, price2: string){
        await this.searchPage.clickOnClearBtn()
        await this.searchPage.fillSearchBar(location)
        await this.searchPage.selectCityOption(location)
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMinValueDropDown()
        await this.searchPage.setMinPrice(price1)
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMaxvalueDropDown()
        await this.searchPage.setMaxPrice(price2)
        await this.searchPage.verifyNoResultsMessage()
    }

    /**
     * This method Performs search for a location, filters Max price below the cheapest listing price, and validates results.
     * @param location - The location to search for.
     * @param price - Maximum price filter range.
     */
    async performSearchWithMaxPriceBelowListingPrice(location: string, price: string){
        await this.searchPage.clickOnClearBtn()
        await this.searchPage.fillSearchBar(location)
        await this.searchPage.selectCityOption(location)
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMaxvalueDropDown()
        await this.searchPage.setMaxPrice(price)
        await this.searchPage.verifyNoResultsMessage()
    }

    /**
     * This method Performs search for a location, filters Min price above the cheapest listing price, and validates results.
     * @param location - The location to search for.
     * @param price - Minimum price filter range.
     */
    async performSearchWithMinPriceAboveListingPrice(location: string, price: string){
        await this.searchPage.clickOnClearBtn()
        await this.searchPage.fillSearchBar(location)
        await this.searchPage.selectCityOption(location)
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMinValueDropDown()
        await this.searchPage.setMinPrice(price)
        await this.searchPage.verifyNoResultsMessage()
    }
    
    /**
     * This method Performs search for a location, filters price range - between, validates, updates price range, and validates results again.
     * @param location - The location to search for.
     * @param price1 - Minimum price filter range.
     * @param price2 - Maximum price filter range.
     * @param lowToHighSort - sort all listings from Price: Low to High to check results
     * @param highToLowSort - sort all listings from Price: High to Low to check results
     */
    async performSearchWithPriceRangeThenUpdatePriceFilter(location: string,price1: string, price2: string, lowToHighSort: string, price3: string, price4: string){
        const minPrice = this.searchPage.parsePrice(price1)
        const maxPrice = this.searchPage.parsePrice(price2);
        const minTypePrice = this.searchPage.parsePrice(price3);
        const maxTypePrice = this.searchPage.parsePrice(price4);
        await this.searchPage.clickOnClearBtn()
        await this.searchPage.fillSearchBar(location)
        await this.searchPage.selectCityOption(location)
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMinValueDropDown()
        await this.searchPage.selectPriceOption(price1)
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMaxvalueDropDown()
        await this.searchPage.selectPriceOption(price2)
        await this.searchPage.selectSortOption(lowToHighSort)
        await this.searchPage.verifyListingsPrice(minPrice, maxPrice);
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMaxvalueDropDown()
        await this.searchPage.setMaxPrice(price4)
        await this.searchPage.clickOnPriceBtn()
        await this.searchPage.clickOnMinValueDropDown()
        await this.searchPage.setMinPrice(price3)
        await this.searchPage.verifyListingsPrice(minTypePrice, maxTypePrice);
    }
}
