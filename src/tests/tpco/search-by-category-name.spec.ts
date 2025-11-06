// spec: toyota-parts-center-test-plan-landing-page.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/search.page';

test.describe('Search Functionality Validation', () => {
  test('4.5 Search by Category Name', async ({ page }) => {
    const searchPage = new SearchPage(page);

    // 1. Click on search input field
    await searchPage.goto();
    await searchPage.clickSearchInput();

    // 2. Type a category name: "oil filters"
    const categoryName = 'oil filters';
    await searchPage.typeInSearchInput(categoryName);

    // Field accepts category name input
    const inputValue = await searchPage.getSearchInputValue();
    expect(inputValue).toBe(categoryName);

    // 3. Wait for autocomplete and click search button
    await page.waitForTimeout(500); // Allow autocomplete to appear
    await searchPage.searchButton.click();

    // Search triggers navigation to category or results page
    await searchPage.waitForSearchResults();
    const currentUrl = searchPage.getCurrentUrl();
    expect(currentUrl).not.toBe('https://autoparts.tustintoyota.com/');
    
    // Results show products from Oil Filters category or search results
    // Wait for the search results page to fully load
    await page.waitForSelector('h1, h2, heading', { state: 'visible', timeout: 10000 });
    
    // Verify we're on a search results page
    const pageHeading = await page.locator('h1, h2').first().textContent();
    expect(pageHeading?.toLowerCase()).toContain('oil');
    
    // Check for product listings or category page (may still be loading)
    await page.waitForTimeout(2000); // Allow products to load
    const hasProducts = await page.locator('[class*="product"], [class*="item"], [data-testid*="product"], img[alt*="oil"], img[alt*="filter"], [href*="oil"], [href*="filter"], a[href*="/products/"]').count();
    expect(hasProducts).toBeGreaterThan(0);
  });
});
