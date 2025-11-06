// spec: toyota-parts-center-test-plan-landing-page.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/search.page';

test.describe('Search Functionality Validation', () => {
  test('4.1 Validate Search Input Field', async ({ page }) => {
    const searchPage = new SearchPage(page);

    // 1. Locate search input field in header
    await searchPage.goto();
    
    // 2. Verify input field attributes
    // Search field displays placeholder: "Search keywords, part numbers or VIN"
    const placeholder = await searchPage.getSearchPlaceholder();
    expect(placeholder).toContain('Search');
    expect(placeholder.toLowerCase()).toMatch(/keywords|part numbers|vin/i);

    // Field is a combobox element (supports autocomplete)
    const isCombobox = await searchPage.isCombobox();
    expect(isCombobox).toBeTruthy();

    // Field is focusable and accepts keyboard input
    await searchPage.clickSearchInput();
    const isFocused = await searchPage.isSearchInputFocused();
    expect(isFocused).toBeTruthy();

    // Field accepts keyboard input
    await searchPage.typeInSearchInput('test');
    const inputValue = await searchPage.getSearchInputValue();
    expect(inputValue).toBe('test');

    // Field has visible border/outline when focused
    await searchPage.clickSearchInput();
    const borderColor = await searchPage.getBorderColor();
    expect(borderColor).toBeTruthy();
    expect(borderColor).not.toBe('rgba(0, 0, 0, 0)'); // Not transparent

    // Field spans appropriate width in header
    const fieldWidth = await searchPage.getSearchFieldWidth();
    expect(fieldWidth).toBeGreaterThan(200); // Reasonable minimum width
  });
});
