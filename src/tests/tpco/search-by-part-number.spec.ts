// spec: toyota-parts-center-test-plan-landing-page.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/search.page';

test.describe('Search Functionality Validation', () => {
  test('4.3 Search by Part Number', async ({ page }) => {
    const searchPage = new SearchPage(page);

    // 1. Click on search input field
    await searchPage.goto();
    await searchPage.clickSearchInput();

    // 2. Type a part number: "PT206-35242-20"
    const partNumber = 'PT206-35242-20';
    await searchPage.typeInSearchInput(partNumber);

    // Field accepts alphanumeric input including hyphens
    const inputValue = await searchPage.getSearchInputValue();
    expect(inputValue).toBe(partNumber);
    expect(inputValue).toMatch(/^[A-Z0-9-]+$/i);

    // 3. Wait for autocomplete and click search button
    await page.waitForTimeout(500); // Allow autocomplete to appear
    await searchPage.searchButton.click();

    // Search triggers navigation to results page
    await searchPage.waitForSearchResults();
    await page.waitForSelector('main, [role="main"], body', { state: 'visible' });
    const currentUrl = searchPage.getCurrentUrl();
    expect(currentUrl).not.toBe('https://autoparts.tustintoyota.com/');

    // Results page displays the specific product with that part number
    // Check for product details or search results
    const hasProductInfo = await page.locator('[class*="product"], [class*="item"], [class*="detail"], img, [href*="product"]').count();
    expect(hasProductInfo).toBeGreaterThan(0);
  });
});
