import { Locator, Page, test } from "@playwright/test";
import { actionWrapper } from "./action-wrapper";


export class BaseActions {
    
    private page: Page

    constructor(page: Page) {
        this.page = page
    }
    /**
     * Clicks an element with logging and error handling.
     * @param locator - The element locator to click.
     * @param description - Description of the action for logs and reports.
     */
    async clickOnElement(locator: Locator, description: string) {
        await test.step(`Click on element: ${description}`, async () => {
            await actionWrapper(
                async () => {
                    console.log(`Clicking on: ${description}`)
                    await locator.click()
                },
                `Click on element: ${description}`,
                this.page
            )
        })
    }
    async selectDropdownOption(locatorOrSelector: Locator | string, option: string, description: string) {
        await test.step(`Select option '${option}' from ${description}`, async () => {
        await actionWrapper(
        async () => {
            console.log(`Selecting option '${option}' from ${description}`);
            if (typeof locatorOrSelector === 'string') {
            await this.page.selectOption(locatorOrSelector, option);
            } else {
            await locatorOrSelector.getByRole('option', { name: option, exact: true }).click();
            }
        },
        `Select option '${option}' from ${description}`,
        this.page
        );
    });
    }
    /**
     * Select an option from a dropdown element with logging and error handling.
     */
    async selectOptionFromDropdown(optionName: string, dropDownName: string) {
        await test.step(`Select option '${optionName} from dropdown`, async () => {
           await actionWrapper(
            async () => {
                console.log(`Selecting option ${optionName} from ${dropDownName} dropdown`)
                await this.page.getByRole('option', { name: optionName, exact: true }).click();
            },
            `Select option '${optionName} from dropdown`,
            this.page
            )
        })
    }
    /**
     * Select an option from a dropdown element with logging and error handling.
     */
    async selectOptionFromNativeDropdown(selector: string, option: string) {
    await test.step(`Select option '${option}' from dropdown: ${selector}`, async () => {
        await actionWrapper(
            async () => {
                console.log(`Selecting option '${option}' from dropdown: ${selector}`);
                await this.page.selectOption(selector, option);
            },
            `Select option '${option}' from dropdown`,
            this.page
        );
    }); 
    }

    /**
     * Assert text is present in an element, with logging, step tracking, and error handling.
     */
    async assertTextInElement(
        locator: Locator,
        expectedText: string,
        description: string,
    ) {
        await test.step(`Assert text in element: ${description}`, async () => {
            await actionWrapper(
                async () => {
                    console.log(
                        `Validating text "${expectedText}" in: ${description}`
                    ); {
                        await test.expect(locator).toHaveText(expectedText);
                    }
                },
                `Assert text in element: ${description}`,
                this.page
            );
        });
    }
    /**
     * Fill an input field with text, with logging, step tracking, and error handling.
     */
    async enterTextInElement(
        locator: Locator,
        text: string,
        description: string
    ) {
        await test.step(`Fill text in element: ${description}`, async () => {
            await actionWrapper(
                async () => {
                    console.log(`Filling "${text}" into: ${description}`);
                    await locator.pressSequentially(text);
                },
                `Fill text in element: ${description}`,
                this.page
            );
        });
    }
}
