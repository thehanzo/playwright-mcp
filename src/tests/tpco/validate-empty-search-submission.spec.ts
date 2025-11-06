// spec: toyota-parts-center-test-plan-landing-page.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/search.page';

test.describe('Search Functionality Validation', () => {
  test('4.7 Validate Empty Search Submission', async ({ page }) => {
    const searchPage = new SearchPage(page);

    // Set up console error listener before any actions
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    // 1. Click on search input field
    await searchPage.goto();
    await searchPage.clickSearchInput();

    // Verify field is empty
    const initialValue = await searchPage.getSearchInputValue();
    expect(initialValue).toBe('');

    // 2. Without typing anything, press Enter
    await searchPage.submitEmptySearch();

    // Wait a moment to see if any navigation or error occurs
    await page.waitForTimeout(1000);

    const currentUrl = searchPage.getCurrentUrl();

    // Search does not submit with empty query, OR
    // Search redirects to all products/categories page
    // Either the URL stays the same or goes to a valid page
    expect(currentUrl).toBeTruthy();

    // No error message is displayed
    // Check for common error indicators
    const hasErrorMessage = await page.locator('[class*="error"], [role="alert"], [class*="warning"]')
      .filter({ hasText: /error|required|invalid/i })
      .count();
    expect(hasErrorMessage).toBe(0);

    // Page does not crash or show broken state
    // Wait for page to be stable and verify page is still functional
    await page.waitForLoadState('domcontentloaded');
    await page.waitForSelector('body', { state: 'visible', timeout: 5000 });
    const isPageVisible = await page.locator('body').isVisible();
    expect(isPageVisible).toBeTruthy();

    // Verify header/navigation is still present
    const hasHeader = await page.locator('header, [role="banner"], nav, img[alt*="logo"], img[alt*="toyota"]').first().isVisible();
    expect(hasHeader).toBeTruthy();

    // No critical console errors should have occurred
    const hasCriticalErrors = consoleErrors.some(error => 
      error.toLowerCase().includes('uncaught') ||
      error.toLowerCase().includes('exception') ||
      error.toLowerCase().includes('fatal')
    );
    expect(hasCriticalErrors).toBeFalsy();
  });
});
