// spec: toyota-parts-center-test-plan-landing-page.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/search.page';

test.describe('Search Functionality Validation', () => {
  test('4.6 Validate Search Field Focus State', async ({ page }) => {
    const searchPage = new SearchPage(page);

    await searchPage.goto();

    // 1. Click on search input field
    await searchPage.clickSearchInput();

    // 2. Observe field state changes
    
    // Field receives focus when clicked
    const isFocused = await searchPage.isSearchInputFocused();
    expect(isFocused).toBeTruthy();

    // Verify the field is in an expanded/active state
    const isExpanded = await searchPage.searchInput.getAttribute('aria-expanded');
    const hasActiveState = await searchPage.searchInput.evaluate((el) => {
      return el === document.activeElement;
    });
    
    // The combobox should be expanded or focused
    expect(isExpanded === 'true' || hasActiveState).toBeTruthy();

    // Autocomplete dropdown may appear (optional check)
    await page.waitForTimeout(500); // Give time for autocomplete to appear
    const autocompleteVisible = await searchPage.isAutocompleteVisible();
    // This is optional, so we just log it, don't assert
    if (autocompleteVisible) {
      console.log('Autocomplete dropdown appeared');
    }
  });
});
