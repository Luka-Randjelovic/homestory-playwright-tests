import { test, Page } from "@playwright/test";

/**
 * Handles exceptions, takes a screenshot, and attaches it to the Playwright report if an error occurs.
 * @param action - The action to perform as a Promise.
 * @param stepName - The name of the test step for logging.
 * @param page - The Playwright Page instance used for taking screenshots.
 */
export async function actionWrapper(
    action: () => Promise<void>,
    stepName: string,
    page: Page
) {
    try {
        await action(); // Attempt to perform the action
    } catch (error) {
        const testName = test.info().title; // Get the test name
        const timestamp = new Date().toISOString().replace(/[:.]/g, "-"); // Generate a timestamp
        // Create a safe screenshot filename
        const screenshotName = `${testName}-${timestamp}.png`.replace(
            /\s+/g,
            "_"
        );
        const screenshotPath = `test-results/${screenshotName}`;

        // Capture and save the screenshot
        console.error(
            `Error in step: ${stepName}. Taking screenshot: ${screenshotName}`
        );
        await page.screenshot({ path: screenshotPath });

        // Re-throw the error to fail the test
        throw error;
    }
}
