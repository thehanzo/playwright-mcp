// spec: toyota-parts-center-test-plan-landing-page.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/search.page';

test.describe('Search Functionality Validation', () => {
  test('4.2 Search by Item Name', async ({ page }) => {
    const searchPage = new SearchPage(page);

    // 1. Click on search input field
    await searchPage.goto();
    await searchPage.clickSearchInput();

    // 2. Type an item name: "floor mats"
    await searchPage.typeInSearchInput('floor mats');

    // Field accepts text input
    const inputValue = await searchPage.getSearchInputValue();
    expect(inputValue).toBe('floor mats');

    // Cursor is visible in input field and text is readable as typed
    const isFocused = await searchPage.isSearchInputFocused();
    expect(isFocused).toBeTruthy();

    // 3. Wait for autocomplete suggestions (if any)
    await page.waitForTimeout(500); // Wait for potential autocomplete
    
    // 4. Click search button
    await searchPage.searchButton.click();

    // Search triggers navigation to results page
    await searchPage.waitForSearchResults();
    await page.waitForSelector('main, [role="main"], body', { state: 'visible' });
    const currentUrl = searchPage.getCurrentUrl();
    expect(currentUrl).toMatch(/search|results|products|floor/i);

    // Results page displays products matching "floor mats"
    // Check for common product listing elements
    const hasProducts = await page.locator('[class*="product"], [class*="item"], [data-testid*="product"], img[alt*="floor"], img[alt*="mat"], [href*="floor"], [href*="mat"]').count();
    expect(hasProducts).toBeGreaterThan(0);
  });
});
