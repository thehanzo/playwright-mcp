// src/visual/pages/landing.page.ts

import { Page, Locator } from '@playwright/test';

export class LandingPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Header elements
  get logo() { return this.page.locator('header img[alt="toyota logo"]'); }
  get logoLink() { return this.page.locator('header a[href="/"]'); }
  get brandingText() { return this.page.locator('header', { hasText: 'Parts Center Online' }); }
  get promoBanner() { return this.page.locator('header [data-testid="promo-banner"]'); }
  get promoBannerClose() { return this.page.locator('header [data-testid="promo-banner-close"]'); }
  get promoBannerLink() { return this.page.locator('header [data-testid="promo-banner"] a[href="/free-shipping"]'); }
  get myDealerBtn() { return this.page.locator('header [data-testid="my-dealer-btn"]'); }
  get myDealerLabel() { return this.page.locator('header [data-testid="my-dealer-btn"]', { hasText: 'My Dealer' }); }
  get myDealerName() { return this.page.locator('header [data-testid="my-dealer-btn"]', { hasText: 'Tustin Toyota' }); }
  get myVehicleBtn() { return this.page.locator('header [data-testid="my-vehicle-btn"]'); }
  get myVehicleLabel() { return this.page.locator('header [data-testid="my-vehicle-btn"]', { hasText: 'My Vehicle' }); }
  get myVehicleAddText() { return this.page.locator('header [data-testid="my-vehicle-btn"]', { hasText: 'Add your vehicle' }); }
  get cartIcon() { return this.page.locator('header img[alt="cart icon"]'); }
  get cartLink() { return this.page.locator('header a[href="/order/cart"]'); }
  get userDrawerBtn() { return this.page.locator('header [data-testid="user-drawer-btn"]'); }
  get userDrawerLabel() { return this.page.locator('header [aria-label="Open User Drawer"]'); }
  get navMenuBtn() { return this.page.locator('header [data-testid="nav-menu-btn"]'); }
  get navMenuText() { return this.page.locator('header [data-testid="nav-menu-btn"]', { hasText: 'Parts & Accessories' }); }
  get navMenuDropdown() { return this.page.locator('header [data-testid="nav-menu-dropdown"]'); }
  get navMenuCategories() { return this.page.locator('header [data-testid="nav-menu-dropdown"] a'); }

  // Hero carousel controls
  get carouselPrevBtn() { return this.page.locator('[data-testid="carousel-prev"]'); }
  get carouselNextBtn() { return this.page.locator('[data-testid="carousel-next"]'); }
  get carouselPagination() { return this.page.locator('[data-testid="carousel-pagination"]'); }
  get carouselPausePlayBtn() { return this.page.locator('[data-testid="carousel-pause-play"]'); }
  get carouselSlide() { return this.page.locator('[data-testid="carousel-slide"]:visible'); }
  get carouselSlideHeading() { return this.page.locator('[data-testid="carousel-slide-heading"]'); }
  get carouselSlideSubheading() { return this.page.locator('[data-testid="carousel-slide-subheading"]'); }
  get carouselSlideCTA() { return this.page.locator('[data-testid="carousel-slide-cta"]'); }
}