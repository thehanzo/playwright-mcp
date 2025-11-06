// spec: toyota-parts-center-test-plan-landing-page.md
import { test, expect } from '@playwright/test';
import { LandingPage } from '../../pages/landing.page';

test.describe('UI Elements and Attributes Validation', () => {
  let landing: LandingPage;

  test.beforeEach(async ({ page }) => {
    await page.goto('https://autoparts.tustintoyota.com/');
    landing = new LandingPage(page);
  });

  test('Validate Logo and Branding', async () => {
    // 1. Navigate to landing page
    // 2. Locate Toyota logo in header
    await expect(landing.logo).toBeVisible();
    // 3. Verify logo attributes
    await expect(landing.logo).toHaveAttribute('alt', 'toyota logo');
    await expect(landing.brandingText).toBeVisible();
    await expect(landing.logoLink).toHaveAttribute('href', '/');
    // Logo dimensions and distortion can be checked with boundingBox or CSS
    const box = await landing.logo.boundingBox();
    expect(box?.width).toBeGreaterThan(40); // Example dimension check
    expect(box?.height).toBeGreaterThan(20);
  });

  test('Validate Promotional Banner', async () => {
    // 1. Verify promotional banner at top of header
    await expect(landing.promoBanner).toBeVisible();
    // 2. Check banner content and close button
    await expect(landing.promoBanner).toContainText('Free ground shipping on orders over $75.00');
    await expect(landing.promoBannerLink).toHaveAttribute('href', '/free-shipping');
    await expect(landing.promoBannerClose).toBeVisible();
    // Banner background color and contrast can be checked with CSS
    const bgColor = await landing.promoBanner.evaluate(el => getComputedStyle(el).backgroundColor);
    expect(bgColor).not.toBe(getComputedStyle(document.querySelector('header')).backgroundColor);
  });

  test('Validate My Dealer Button', async () => {
    // 1. Locate "My Dealer" button in header
    await expect(landing.myDealerBtn).toBeVisible();
    // 2. Verify button attributes and content
    await expect(landing.myDealerLabel).toBeVisible();
    await expect(landing.myDealerName).toBeVisible();
    // GPS icon can be checked by icon presence or alt text
    await expect(landing.myDealerBtn.locator('svg')).toBeVisible();
    // Cursor pointer on hover
    const cursor = await landing.myDealerBtn.evaluate(el => getComputedStyle(el).cursor);
    expect(cursor).toBe('pointer');
  });

  test('Validate My Vehicle Button', async () => {
    // 1. Locate "My Vehicle" button in header
    await expect(landing.myVehicleBtn).toBeVisible();
    // 2. Verify button attributes
    await expect(landing.myVehicleLabel).toBeVisible();
    await expect(landing.myVehicleAddText).toBeVisible();
    await expect(landing.myVehicleBtn.locator('svg')).toBeVisible();
    const cursor = await landing.myVehicleBtn.evaluate(el => getComputedStyle(el).cursor);
    expect(cursor).toBe('pointer');
  });

  test('Validate Cart Icon', async () => {
    // 1. Locate cart icon in header
    await expect(landing.cartIcon).toBeVisible();
    // 2. Verify cart icon attributes
    await expect(landing.cartIcon).toHaveAttribute('alt', 'cart icon');
    await expect(landing.cartLink).toHaveAttribute('href', '/order/cart');
    const cursor = await landing.cartIcon.evaluate(el => getComputedStyle(el).cursor);
    expect(cursor).toBe('pointer');
  });

  test('Validate User Drawer Button', async () => {
    // 1. Locate user account button in header
    await expect(landing.userDrawerBtn).toBeVisible();
    // 2. Verify button attributes
    await expect(landing.userDrawerLabel).toBeVisible();
    await expect(landing.userDrawerBtn.locator('svg')).toBeVisible();
    const cursor = await landing.userDrawerBtn.evaluate(el => getComputedStyle(el).cursor);
    expect(cursor).toBe('pointer');
  });

  test('Validate Navigation Menu Button', async () => {
    // 1. Locate "Parts & Accessories" menu button
    await expect(landing.navMenuBtn).toBeVisible();
    // 2. Verify button and dropdown content
    await expect(landing.navMenuText).toBeVisible();
    await landing.navMenuBtn.click();
    await expect(landing.navMenuDropdown).toBeVisible();
    const categories = await landing.navMenuCategories.allTextContents();
    expect(categories).toEqual(expect.arrayContaining([
      'Cargo Management', 'Oil Filters', 'Floor Mats', 'Roof Rack', 'Tow Hitch'
    ]));
  });

  test('Validate Hero Carousel Controls', async () => {
    // 1. Locate carousel navigation controls
    await expect(landing.carouselPrevBtn).toBeVisible();
    await expect(landing.carouselNextBtn).toBeVisible();
    // 2. Verify Previous and Next buttons
    await expect(landing.carouselPrevBtn.locator('svg')).toBeVisible();
    await expect(landing.carouselNextBtn.locator('svg')).toBeVisible();
    // 3. Verify pagination indicators
    await expect(landing.carouselPagination).toBeVisible();
    await expect(landing.carouselPausePlayBtn).toBeVisible();
    // Previous button disabled state
    const prevDisabled = await landing.carouselPrevBtn.isDisabled();
    expect(prevDisabled).toBe(true);
  });

  test('Validate Hero Carousel Slide Content', async () => {
    // 1. View first slide in carousel
    await expect(landing.carouselSlide).toBeVisible();
    // 2. Verify slide content and CTAs
    await expect(landing.carouselSlideHeading).toBeVisible();
    await expect(landing.carouselSlideSubheading).toBeVisible();
    await expect(landing.carouselSlideCTA).toBeVisible();
    const ctaLabels = await landing.carouselSlideCTA.allTextContents();
    expect(ctaLabels.length).toBeGreaterThan(0);
    ctaLabels.forEach(label => expect(['Shop Gear', 'Upgrade Exterior']).toContain(label));
  });
});