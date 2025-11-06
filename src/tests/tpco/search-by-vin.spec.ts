// spec: toyota-parts-center-test-plan-landing-page.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/search.page';

test.describe('Search Functionality Validation', () => {
  // VIN search is supported through the "My Vehicle" / "Add your vehicle" flow
  test('4.4 Search by VIN', async ({ page }) => {
    const searchPage = new SearchPage(page);
    const vin = '5TFUY5F13MX922447';

    // 1. Navigate to the site
    await searchPage.goto();

    // 2. Handle cookie consent banner if present
    const acceptCookies = page.locator('button', { hasText: /accept/i });
    const cookiesVisible = await acceptCookies.isVisible().catch(() => false);
    if (cookiesVisible) {
      await acceptCookies.click();
      await page.waitForTimeout(500);
    }

    // 3. Click on "My Vehicle" / "Add your vehicle" button
    const myVehicleButton = page.locator('button', { hasText: /My Vehicle|Add your vehicle/i }).first();
    await myVehicleButton.click();

    // 4. Wait for vehicle drawer to appear
    await page.waitForTimeout(1000);
    
    // 5. Click on VIN tab
    const vinTab = page.locator('[role="tab"]').filter({ hasText: /^VIN$/i });
    await vinTab.click();
    await page.waitForTimeout(500);

    // 6. Look for VIN input field in the VIN tabpanel
    const vinTabpanel = page.locator('[role="tabpanel"]');
    const vinInput = vinTabpanel.locator('input, textarea, [role="textbox"]').first();
    await vinInput.waitFor({ state: 'visible', timeout: 5000 });

    // 7. Enter the VIN
    await vinInput.click();
    await vinInput.fill(vin);
    
    // Field accepts VIN format (17 alphanumeric characters)
    const inputValue = await vinInput.inputValue();
    expect(inputValue).toBe(vin);
    expect(inputValue).toHaveLength(17);
    expect(inputValue).toMatch(/^[A-Z0-9]{17}$/i);

    // 8. Wait for VIN validation to occur
    await page.waitForTimeout(3000); // Allow VIN validation API call
    
    // 9. Verify VIN validation occurred (either success or error message)
    const addButton = vinTabpanel.locator('button', { hasText: /add vehicle/i });
    const hasValidationResponse = await page.locator('text=/vehicle not found|vehicle found|invalid vin/i').isVisible().catch(() => false);
    const isButtonEnabled = await addButton.isEnabled().catch(() => false);
    
    // VIN input accepts the format and triggers validation
    // Either button becomes enabled (valid VIN) or error message appears (invalid VIN)
    expect(hasValidationResponse || isButtonEnabled).toBeTruthy();
    
    // 10. Test passes if VIN flow works - validation happened
    // Note: The specific VIN may not be in the database, which is expected
    // The test validates that the VIN input and validation flow functions correctly
  });
});
