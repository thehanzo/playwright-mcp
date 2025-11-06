import { Page, Locator } from '@playwright/test';

/**
 * Page Object for Search Functionality on Toyota Parts Center Online
 * Handles all search-related elements and interactions
 */
export class SearchPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Search input field - combobox that accepts various search types
    this.searchInput = page.locator('input[role="combobox"][placeholder*="Search"]');
    // Alternative selector if the above doesn't match
    // this.searchInput = page.locator('input[type="search"]');
    this.searchButton = page.locator('button').filter({ hasText: /^Search$/i });
  }

  /**
   * Navigate to the Toyota Parts Center landing page
   */
  async goto() {
    await this.page.goto('https://autoparts.tustintoyota.com/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Get the placeholder text of the search input
   */
  async getSearchPlaceholder(): Promise<string> {
    return await this.searchInput.getAttribute('placeholder') || '';
  }

  /**
   * Check if search input is a combobox (supports autocomplete)
   */
  async isCombobox(): Promise<boolean> {
    const role = await this.searchInput.getAttribute('role');
    return role === 'combobox';
  }

  /**
   * Check if search input is focusable
   */
  async isFocusable(): Promise<boolean> {
    await this.searchInput.focus();
    return await this.searchInput.evaluate((el) => el === document.activeElement);
  }

  /**
   * Get the computed border color of the search input (for focus state validation)
   */
  async getBorderColor(): Promise<string> {
    return await this.searchInput.evaluate((el) => {
      return window.getComputedStyle(el).borderColor;
    });
  }

  /**
   * Get the computed background color of the search input
   */
  async getBackgroundColor(): Promise<string> {
    return await this.searchInput.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor;
    });
  }

  /**
   * Get the width of the search input field
   */
  async getSearchFieldWidth(): Promise<number> {
    const box = await this.searchInput.boundingBox();
    return box?.width || 0;
  }

  /**
   * Click on the search input field
   */
  async clickSearchInput() {
    await this.searchInput.click();
  }

  /**
   * Type text into the search input field
   * @param searchQuery - The text to type
   */
  async typeInSearchInput(searchQuery: string) {
    await this.searchInput.fill(searchQuery);
  }

  /**
   * Clear the search input field
   */
  async clearSearchInput() {
    await this.searchInput.clear();
  }

  /**
   * Search for a query by typing and pressing Enter
   * @param searchQuery - The search query to execute
   */
  async searchByEnter(searchQuery: string) {
    await this.searchInput.click();
    await this.searchInput.fill(searchQuery);
    await this.searchInput.press('Enter');
  }

  /**
   * Search for a query by typing and clicking search button
   * @param searchQuery - The search query to execute
   */
  async searchByButton(searchQuery: string) {
    await this.searchInput.click();
    await this.searchInput.fill(searchQuery);
    await this.searchButton.click();
  }

  /**
   * Submit search with empty query
   */
  async submitEmptySearch() {
    await this.searchInput.click();
    await this.searchInput.press('Enter');
  }

  /**
   * Wait for navigation after search submission
   */
  async waitForSearchResults() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Get the current URL after search
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Check if autocomplete dropdown is visible
   */
  async isAutocompleteVisible(): Promise<boolean> {
    // This selector may need adjustment based on actual implementation
    const autocomplete = this.page.locator('[role="listbox"], [class*="autocomplete"], [class*="suggestions"]');
    return await autocomplete.isVisible().catch(() => false);
  }

  /**
   * Check if the search input is currently focused
   */
  async isSearchInputFocused(): Promise<boolean> {
    return await this.searchInput.evaluate((el) => el === document.activeElement);
  }

  /**
   * Get the value currently in the search input
   */
  async getSearchInputValue(): Promise<string> {
    return await this.searchInput.inputValue();
  }
}
