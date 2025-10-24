import { test, expect, Locator, Page } from "@playwright/test";
import { BaseActions } from "../utils/base-actions";

export class SearchPage {
  readonly page: Page;
  readonly baseActions: BaseActions;
  readonly searchBar: Locator;
  readonly clearBtn: Locator;
  readonly listingAddresses: Locator;
  readonly priceBtn: Locator;
  readonly minValueDropDown: Locator;
  readonly maxValueDropDown: Locator;
  readonly sortBtn: string;
  readonly listingPrices: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.baseActions = new BaseActions(page);
    this.searchBar = page.locator("#location_input");
    this.clearBtn = page.getByRole("button", { name: "Clear" });
    this.listingAddresses = page.locator(
      "#listingsGrid .listingItem__address___CKkGl"
    );
    this.priceBtn = page.locator('button[class*="priceRange__toggleButton"]');
    this.minValueDropDown = page.locator('input[aria-label="Minimum Price"]');
    this.maxValueDropDown = page.locator('input[aria-label="Maximum Price"]');
    this.sortBtn = "#sort";
    this.listingPrices = page.locator(
      "#listingsGrid .listingItem__price___f8owm"
    );
    this.noResultsMessage = page.locator(
      "#noListings.listings__noListings___CLDBd"
    );
  }
  /**
   * This method clicks on Clear button
   */
  async clickOnClearBtn() {
    await this.baseActions.clickOnElement(
        this.clearBtn, 
        "Clear button");
  }

  /**
   * This method fills the search bar with the specified location.
   * @param location - The location to enter in the search bar.
   */
  async fillSearchBar(location: string) {
    await this.baseActions.enterTextInElement(
      this.searchBar,
      location,
      "Search bar"
    );
  }

  /**
   * This method enter price in Minimum Price Range element
   * @param price minimum price value
   */
  async setMinPrice(price: string) {
    const cleanPrice = price.replace(/[^0-9]/g, "");
    await this.baseActions.enterTextInElement(
      this.minValueDropDown,
      cleanPrice,
      "Min price value"
    );
    await this.minValueDropDown.press("Enter");
  }

  /**
   * This method enter price in Maximum Price Range element
   * @param price maximum price value
   */
  async setMaxPrice(price: string) {
    const cleanPrice = price.replace(/[^0-9]/g, "");
    await this.baseActions.enterTextInElement(
      this.maxValueDropDown,
      cleanPrice,
      "Max price value"
    );
    await this.maxValueDropDown.press("Enter");
  }

  /**
   * Select the city option from drop down menu
   * @param city
   */
  async selectCityOption(city: string) {
    await this.baseActions.selectOptionFromDropdown(city, "search bar");
  }

  /**
   * Select the price option from drop down menu
   * @param price
   */
  async selectPriceOption(price: string) {
    await this.baseActions.selectOptionFromDropdown(
        price, 
        "Price Range");
  }

  /**
   * Verifies that all listing tiles contain the expected location.
   * @param expectedLocation - The expected location text in listings.
   */
  async verifyListingsLocation(expectedLocation: string) {
    await test.step(`Verify all listings contain: ${expectedLocation}`, async () => {
      await expect(this.listingAddresses.first()).toBeVisible({
        timeout: 10000,
      });

      const count = await this.listingAddresses.count();
      console.log(`Verifying location for ${count} listings...`);

      // Iterate through all the address elements and assert the text
      for (let i = 0; i < count; ++i) {
        const addressLocator = this.listingAddresses.nth(i);
        const addressText = (await addressLocator.textContent())?.trim();
        console.log(`Listing ${i + 1}: ${addressText}`);
        try {
          await expect(addressLocator).toContainText(expectedLocation);
        } catch {
          console.error(`FAILED at listing ${i + 1}`);
          console.error(`Expected: ${expectedLocation}`);
          console.error(`Actual:   ${addressText}`);
          throw new Error(
            `Listing ${
              i + 1
            } does NOT contain expected location '${expectedLocation}'\nActual: "${addressText}"`
          );
        }
      }
      console.log(
        `All ${count} listings successfully verified as '${expectedLocation}'`
      );
    });
  }

  /**
   * Verifies that all listing prices are within the specified range.
   * @param minPrice - The minimum price threshold (e.g., 300000).
   * @param maxPrice - The maximum price threshold (e.g., 500000, optional).
   */
  async verifyListingsPrice(minPrice: number, maxPrice?: number) {
    const rangeText = maxPrice
      ? `between $${minPrice} and $${maxPrice}`
      : `>= $${minPrice}`;

    await test.step(`Verify all listings have price ${rangeText}`, async () => {
      await expect(this.listingPrices.first()).toBeVisible({ timeout: 10000 });
      await this.page.waitForTimeout(5000);

      const count = await this.listingPrices.count();
      const header = `Verifying ${count} listings with price ${rangeText}`;
      console.log("=".repeat(header.length));
      console.log(header);
      console.log("=".repeat(header.length));

      for (let i = 0; i < count; i++) {
        const priceText = (await this.listingPrices
          .nth(i)
          .textContent())!.trim();

        const parsedPrice = this.parsePrice(priceText);

        console.log(
          `Listing ${i + 1} price: "${priceText}" (parsed: $${parsedPrice})`
        );

        if (parsedPrice < minPrice || (maxPrice && parsedPrice > maxPrice)) {
          throw new Error(
            `Listing ${
              i + 1
            } has invalid price: $${parsedPrice}. Expected ${rangeText}`
          );
        }
      }
      console.log(`All ${count} listings verified successfully (${rangeText})`);
    });
  }

  /**
   * This method clicks on Price button
   */
  async clickOnPriceBtn() {
    await this.baseActions.clickOnElement(this.priceBtn, "Price button");
    await this.page.waitForTimeout(5000);
  }

  /**
   * This method clicks on Min Value Price dropdown
   */
  async clickOnMinValueDropDown() {
    await this.baseActions.clickOnElement(
      this.minValueDropDown,
      "Min Price dropdown"
    );
  }

  /**
   * This method clicks on Max Value Price dropdown
   */
  async clickOnMaxvalueDropDown() {
    await this.baseActions.clickOnElement(
      this.maxValueDropDown,
      "Max Price dropdown"
    );
  }

  /**
   * This method selects sort option from dropdown
   * @param sort sort option
   */
  async selectSortOption(sort: string) {
    await this.baseActions.selectOptionFromNativeDropdown(this.sortBtn, sort);
  }

  /**
   * Parses price text to a number, handling various formats and removing cash back suffix.
   * @param priceText - The raw price text (e.g., "$350,000", "$350,000$1,000 Cash Back").
   * @returns The parsed price as a number.
   */
  parsePrice(priceText: string): number {
    const priceMatch = priceText.match(/^\$[\d,]+(\.\d+)?/);
    if (!priceMatch) {
      throw new Error(`Failed to extract price from text: ${priceText}`);
    }
    const cleanedText = priceMatch[0].replace(/[$.,]/g, "");
    const price = parseInt(cleanedText, 10);
    if (isNaN(price)) {
      throw new Error(`Failed to parse price text: ${priceText}`);
    }
    return price;
  }

  /**
   * Verifies that the "no results" message is displayed on the page.
   */
  async verifyNoResultsMessage() {
    await this.baseActions.assertTextInElement(
      this.noResultsMessage,
      "There are no results for your search.",
      "Listing Results"
    );
  }
}
