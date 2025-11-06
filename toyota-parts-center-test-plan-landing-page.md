# Toyota Parts Center Online - Landing Page Test Plan

## Application Overview

The Toyota Parts Center Online landing page (https://autoparts.tustintoyota.com/) is the primary entry point for customers to browse and purchase genuine Toyota parts and accessories. The application features:

- **Hero Carousel**: Multi-slide promotional carousel showcasing seasonal promotions, products, and services
- **Top Categories Section**: Grid of category cards for quick navigation to popular product categories
- **Best Sellers Section**: Product showcase displaying popular items with detailed product cards
- **Search Functionality**: Advanced search supporting VIN numbers, categories, item names, and part numbers
- **Dealer Selection**: Display and selection of the current dealership (Tustin Toyota)
- **Vehicle Management**: Option to add and manage user vehicles for fitment checking
- **User Account Integration**: Access to cart, favorites, orders, and account management
- **Navigation**: Primary navigation menu with parts and accessories categories

## Test Scenarios

### 1. Page Layout Validation

#### 1.1 Validate Overall Page Structure
**Steps:**
1. Navigate to https://autoparts.tustintoyota.com/
2. Wait for page to fully load (DOM and images)
3. Verify page sections are rendered in correct order

**Expected Results:**
- Header section is present at the top of the page
- Hero carousel section is visible below the header
- Main content area contains Top Categories section
- Best Sellers section appears below Top Categories
- Footer section is present at the bottom of the page
- All sections are visible without horizontal scrolling on desktop viewport

#### 1.2 Validate Responsive Layout Structure
**Steps:**
1. Load the landing page
2. Set viewport to desktop resolution (1920x1080)
3. Verify layout structure
4. Set viewport to tablet resolution (768x1024)
5. Verify layout adapts
6. Set viewport to mobile resolution (375x667)
7. Verify mobile layout

**Expected Results:**
- Desktop: Multi-column grid layout for categories and products
- Tablet: Adjusted grid with fewer columns
- Mobile: Single or dual column layout
- No content overflow or horizontal scrolling on any viewport
- All interactive elements remain accessible

#### 1.3 Validate Hero Carousel Layout
**Steps:**
1. Navigate to landing page
2. Locate the hero carousel section
3. Verify carousel structure

**Expected Results:**
- Carousel container is visible and centered
- Carousel slides are displayed properly
- Navigation controls (Previous/Next buttons) are visible
- Pagination indicators are present at the bottom
- At least one slide is visible on page load
- Carousel height is consistent across slides

#### 1.4 Validate Top Categories Section Layout
**Steps:**
1. Scroll to Top Categories section
2. Verify section heading is present
3. Count number of category cards displayed
4. Verify card arrangement

**Expected Results:**
- "Top Categories" heading is visible
- Subtitle describing the section is present
- Multiple category cards are displayed in a grid layout
- Cards are evenly spaced and aligned
- Each card displays an image and category name
- Grid adjusts based on viewport size

#### 1.5 Validate Best Sellers Section Layout
**Steps:**
1. Scroll to Best Sellers section
2. Verify section heading is present
3. Count number of product cards displayed
4. Verify pagination controls

**Expected Results:**
- "Best Sellers" heading is visible
- Multiple product cards are displayed in a grid
- Pagination controls (Previous, Page numbers, Next) are visible at the bottom
- Cards maintain consistent dimensions and spacing
- At least 3-6 product cards are visible per page

---

### 2. Header and Footer Presence Validation

#### 2.1 Validate Header Presence
**Steps:**
1. Navigate to landing page
2. Verify header section is visible at the top of the page

**Expected Results:**
- Header is present and fixed/sticky at top of viewport
- Header contains all expected sections (branding, search, navigation, utilities)
- Header remains visible when scrolling down the page

#### 2.2 Validate Footer Presence
**Steps:**
1. Scroll to bottom of landing page
2. Verify footer section is visible

**Expected Results:**
- Footer is present at the bottom of the page
- Footer contains dealer information section
- Footer contains navigation links section
- Footer displays copyright and legal information

---

### 3. UI Elements and Attributes Validation

#### 3.1 Validate Logo and Branding
**Steps:**
1. Navigate to landing page
2. Locate Toyota logo in header
3. Verify logo attributes

**Expected Results:**
- Toyota logo is visible and properly rendered
- Logo has alt text "toyota logo"
- "Parts Center Online" text is displayed next to logo
- Logo is a clickable link to homepage (/)
- Logo maintains proper dimensions and is not distorted

#### 3.2 Validate Promotional Banner
**Steps:**
1. Verify promotional banner at top of header
2. Check banner content and close button

**Expected Results:**
- Promotional banner displays: "Free ground shipping on orders over $75.00 (up to $200 value)."
- Banner has a clickable link to /free-shipping
- Close button (X icon) is visible and functional
- Banner background color is distinct from header
- Text is readable with proper contrast

#### 3.3 Validate My Dealer Button
**Steps:**
1. Locate "My Dealer" button in header
2. Verify button attributes and content

**Expected Results:**
- Button displays GPS icon
- Button shows "My Dealer" label
- Current dealer "Tustin Toyota" is displayed
- Button has cursor pointer on hover
- Icon and text are properly aligned

#### 3.4 Validate My Vehicle Button
**Steps:**
1. Locate "My Vehicle" button in header
2. Verify button attributes

**Expected Results:**
- Button displays vehicle icon
- Button shows "My Vehicle" label
- Text "Add your vehicle" is displayed when no vehicle is added
- Button has cursor pointer on hover
- Icon and text are properly aligned

#### 3.5 Validate Cart Icon
**Steps:**
1. Locate cart icon in header
2. Verify cart icon attributes

**Expected Results:**
- Cart icon is visible and properly rendered
- Icon has alt text "cart icon"
- Cart is a clickable link to /order/cart
- Icon has cursor pointer on hover
- Cart icon is positioned in utility section of header

#### 3.6 Validate User Drawer Button
**Steps:**
1. Locate user account button in header
2. Verify button attributes

**Expected Results:**
- User drawer button displays user icon
- Button label "Open User Drawer" is accessible
- Button has cursor pointer on hover
- Icon is properly rendered and visible

#### 3.7 Validate Navigation Menu Button
**Steps:**
1. Locate "Parts & Accessories" menu button
2. Verify button and dropdown content

**Expected Results:**
- Button displays menu icon
- Button shows "Parts & Accessories" text
- Button has cursor pointer on hover
- When clicked, dropdown menu reveals category links
- Categories include: Cargo Management, Oil Filters, Floor Mats, Roof Rack, Tow Hitch, etc.

#### 3.8 Validate Hero Carousel Controls
**Steps:**
1. Locate carousel navigation controls
2. Verify Previous and Next buttons
3. Verify pagination indicators

**Expected Results:**
- Previous button displays left chevron icon
- Next button displays right chevron icon
- Previous button is disabled when on first slide
- Buttons have cursor pointer on hover
- Pagination dots/numbers are visible and indicate current slide
- Pause/Play button is visible with appropriate icon

#### 3.9 Validate Hero Carousel Slide Content
**Steps:**
1. View first slide in carousel
2. Verify slide content and CTAs

**Expected Results:**
- Slide displays high-quality background image
- Heading text is visible and readable
- Subheading/description text is present
- Call-to-action buttons are visible
- CTA buttons have proper labels (e.g., "Shop Gear", "Upgrade Exterior")
- CTA buttons have cursor pointer on hover
- Text has sufficient contrast against background

---

### 4. Search Functionality Validation

#### 4.1 Validate Search Input Field
**Steps:**
1. Locate search input field in header
2. Verify input field attributes

**Expected Results:**
- Search field displays placeholder: "Search keywords, part numbers or VIN"
- Field is a combobox element (supports autocomplete)
- Field is focusable and accepts keyboard input
- Field has visible border/outline when focused
- Field spans appropriate width in header

#### 4.2 Search by Item Name
**Steps:**
1. Click on search input field
2. Type an item name: "floor mats"
3. Wait for autocomplete suggestions (if any)
4. Press Enter or click search button

**Expected Results:**
- Field accepts text input
- Cursor is visible in input field
- Text is readable as typed
- Search triggers navigation to results page
- Results page displays products matching "floor mats"

#### 4.3 Search by Part Number
**Steps:**
1. Click on search input field
2. Type a part number: "PT206-35242-20"
3. Press Enter

**Expected Results:**
- Field accepts alphanumeric input including hyphens
- Search triggers navigation to results page
- Results page displays the specific product with that part number
- If exact match exists, product details are shown

#### 4.4 Search by VIN
**Steps:**
1. Click on search input field
2. Type a sample VIN: "5TFUY5F13MX922447"
3. Press Enter

**Expected Results:**
- Field accepts VIN format (17 alphanumeric characters)
- Search triggers VIN-based product recommendations
- Results page shows parts compatible with the vehicle identified by VIN
- System may prompt to add vehicle to "My Vehicle"

#### 4.5 Search by Category Name
**Steps:**
1. Click on search input field
2. Type a category name: "oil filters"
3. Press Enter

**Expected Results:**
- Field accepts category name input
- Search triggers navigation to category or results page
- Results show products from Oil Filters category
- Category page displays all oil filter products

#### 4.6 Validate Search Field Focus State
**Steps:**
1. Click on search input field
2. Observe field state changes

**Expected Results:**
- Field receives focus when clicked
- Field displays expanded state indicator
- Search field background may change color
- Field border or outline becomes more prominent
- Autocomplete dropdown may appear

#### 4.7 Validate Empty Search Submission
**Steps:**
1. Click on search input field
2. Without typing anything, press Enter

**Expected Results:**
- Search does not submit with empty query, OR
- Search redirects to all products/categories page
- No error message is displayed
- Page does not crash or show broken state

---

### 5. Category Cards Validation (Top Categories Section)

#### 5.1 Validate Category Card Structure
**Steps:**
1. Scroll to Top Categories section
2. Select first category card
3. Verify card elements

**Expected Results:**
- Card displays product category image
- Image has alt text describing the category
- Category name is displayed below/over image
- Card is a clickable link
- Card has cursor pointer on hover
- Card maintains aspect ratio

#### 5.2 Validate Category Card Images
**Steps:**
1. Inspect each category card image
2. Verify image loading and quality

**Expected Results:**
- All category images load successfully
- Images are not broken or showing placeholder icons
- Images are relevant to their category
- Images have consistent dimensions across cards
- Images have appropriate alt text

#### 5.3 Validate Category Card Links
**Steps:**
1. Hover over each category card
2. Verify link destination
3. Click on a category card

**Expected Results:**
- Each card is a clickable link
- Hover state provides visual feedback (cursor change)
- Link URLs follow pattern: /products/category/[category-path]
- Clicking card navigates to corresponding category page
- Navigation occurs without page errors

#### 5.4 Validate Category Card Text
**Steps:**
1. Verify text on each category card
2. Check text readability and styling

**Expected Results:**
- Category name is clearly visible
- Text has sufficient contrast against background
- Font size is readable
- Text is properly positioned within card
- Text does not overflow or truncate

#### 5.5 Validate Specific Category Cards Present
**Steps:**
1. Scroll through Top Categories section
2. Verify presence of key categories

**Expected Results:**
- "Oil Filters" category card is present
- "Cabin Air Filters" category card is present
- "Brake Pads & Shoes" category card is present
- "Brake Drums & Rotors" category card is present
- "Windshield Wiper Blades" category card is present
- "Coolant" category card is present
- "Touch Up Paint" category card is present
- "Engine Air Filters" category card is present

---

### 6. Product Cards Validation (Best Sellers Section)

#### 6.1 Validate Product Card Structure
**Steps:**
1. Scroll to Best Sellers section
2. Select first product card
3. Verify card structure and layout

**Expected Results:**
- Card displays product image at the top
- "BEST SELLER" badge is visible (if applicable)
- "Add to favorites" heart icon is present in top corner
- Part number is displayed with # prefix
- Price information is shown (current price and MSRP if discounted)
- Product name/title is visible
- "Add To Cart" button is present
- "Check to see if this fits" button is present
- Pickup and shipping information is displayed
- All elements are properly aligned and spaced

#### 6.2 Validate Product Card Image
**Steps:**
1. Inspect product image on card
2. Verify image attributes and quality

**Expected Results:**
- Product image loads successfully
- Image is not broken or showing placeholder
- Image has descriptive alt text including product name
- Image is properly sized and not distorted
- Image is clickable and links to product detail page

#### 6.3 Validate "BEST SELLER" Badge
**Steps:**
1. Locate products with "BEST SELLER" badge
2. Verify badge styling and position

**Expected Results:**
- Badge displays text "BEST SELLER"
- Badge has distinct background color (typically red, orange, or gold)
- Badge is positioned prominently on product image
- Badge text is readable with good contrast
- Badge does not obscure important product details

#### 6.4 Validate "Add to Favorites" Button
**Steps:**
1. Locate heart icon on product card
2. Verify button attributes and functionality

**Expected Results:**
- Heart icon is visible in top-right corner of product image
- Icon has alt text "heart empty icon" when not favorited
- Button has accessible label "Add to favorites"
- Button has cursor pointer on hover
- Button is clickable
- Visual feedback occurs on hover (color change or scale)

#### 6.5 Validate Part Number Display
**Steps:**
1. Locate part number on product card
2. Verify format and styling

**Expected Results:**
- Part number is prefixed with "#" symbol
- Part number follows format: #XXXXX-XXXXX-XX
- Example: "#PT206-35242-20"
- Part number text is styled distinctly (different color or font weight)
- Text is readable and not truncated
- Part number is positioned prominently on card

#### 6.6 Validate Price Display
**Steps:**
1. Locate price information on product card
2. Verify price formatting and display

**Expected Results:**
- Current price is displayed in dollars (e.g., "$148.75")
- Price uses proper currency formatting with $ symbol
- If discounted, MSRP is shown with strikethrough or "MSRP" label
- Example: "MSRP $199.00"
- Discount/sale price is more prominent than MSRP
- Separator line may divide current price from MSRP
- All numbers are properly formatted and aligned

#### 6.7 Validate Product Name
**Steps:**
1. Locate product name on card
2. Verify text display and styling

**Expected Results:**
- Product name is clearly visible
- Example: "All Weather Floor Liners"
- Text is readable with appropriate font size
- Product name does not truncate unless very long
- Text has good contrast against background
- Name is clickable and links to product detail page

#### 6.8 Validate "Add To Cart" Button
**Steps:**
1. Locate "Add To Cart" button on product card
2. Verify button attributes

**Expected Results:**
- Button displays text "Add To Cart" or "Add [Product Name] to cart"
- Button has distinct styling (solid background color, typically primary brand color)
- Button has cursor pointer on hover
- Button provides visual feedback on hover (color change, shadow, or scale)
- Button is wide enough to be easily clickable
- Button is positioned prominently on card

#### 6.9 Validate "Check to See If This Fits" Button
**Steps:**
1. Locate fitment check button on product card
2. Verify button content and styling

**Expected Results:**
- Button displays checkmark or magnifying glass icon
- Button shows text "Check" or "Check to see if this fits"
- Additional text "to see if this fits" may be present
- Button has cursor pointer on hover
- Button has distinct styling from Add To Cart button
- Icon and text are properly aligned
- Button is accessible and clickable

#### 6.10 Validate Pickup Information
**Steps:**
1. Locate pickup information section on card
2. Verify content and display

**Expected Results:**
- Section shows "Pickup" label
- Text displays: "from Tustin Toyota" or current dealer name
- Icon may be present indicating pickup availability
- Text is readable with appropriate font size
- Information is positioned in delivery options area

#### 6.11 Validate Shipping Information
**Steps:**
1. Locate shipping information section on card
2. Verify content and display

**Expected Results:**
- Section shows "Ship to me" label
- Delivery timeframe is displayed: "in 2 - 5 days" or similar
- Icon may be present indicating shipping availability
- Text is readable with appropriate font size
- Information is positioned alongside pickup information

#### 6.12 Validate Product Card as Clickable Link
**Steps:**
1. Verify entire product card is clickable
2. Check link destination

**Expected Results:**
- Entire card acts as a link to product detail page
- Link URL follows pattern: /products/product/[product-slug]
- Example: /products/product/all-weather-floor-liners-pt2063524220
- Cursor changes to pointer when hovering over card
- Card provides visual feedback on hover
- Card does not have nested link conflicts (all buttons work independently)

#### 6.13 Validate Multiple Product Cards Consistency
**Steps:**
1. View all visible product cards in Best Sellers section
2. Compare card layouts and styling

**Expected Results:**
- All cards have consistent dimensions
- All cards follow same layout structure
- Spacing between cards is uniform
- All cards display same information elements (even if some are empty)
- Visual alignment is maintained across all cards
- Cards maintain consistent styling and colors

#### 6.14 Validate Product Card Hover State
**Steps:**
1. Hover mouse over product card
2. Observe visual changes

**Expected Results:**
- Card provides visual feedback on hover
- Possible effects: subtle shadow, scale transform, border highlight
- Hover state clearly indicates card is interactive
- Transition is smooth (not jarring)
- Hover state does not obscure content
- All buttons remain visible and accessible during hover

---

### 7. Pagination Controls Validation (Best Sellers Section)

#### 7.1 Validate Pagination Control Presence
**Steps:**
1. Scroll to bottom of Best Sellers section
2. Locate pagination controls

**Expected Results:**
- Pagination controls are visible below product grid
- Controls include: Previous button, Page numbers, Next button
- Controls are horizontally centered
- Controls have clear visual hierarchy

#### 7.2 Validate Previous Page Button
**Steps:**
1. On first page, locate Previous button
2. Verify button state

**Expected Results:**
- Previous button displays left chevron icon
- Button is disabled on first page (non-clickable)
- Disabled state is visually distinct (grayed out or reduced opacity)
- Button has no cursor pointer when disabled
- Button has accessible label "Previous Page"

#### 7.3 Validate Next Page Button
**Steps:**
1. On first page with multiple pages available
2. Locate Next button
3. Verify button attributes

**Expected Results:**
- Next button displays right chevron icon
- Button is enabled when more pages exist
- Button has cursor pointer on hover
- Button has accessible label "Next page" or "Next Page"
- Button provides visual feedback on hover

#### 7.4 Validate Page Number Buttons
**Steps:**
1. Locate page number buttons
2. Verify current page indicator
3. Check available page numbers

**Expected Results:**
- Multiple page number buttons are visible (e.g., 1, 2, 3, 4, 5)
- Current page button is visually distinct (highlighted or different color)
- Other page buttons have cursor pointer on hover
- Clicking page number navigates to that page
- Page numbers update current page indicator
- Button labels match page numbers (e.g., "page 1", "page 2")

#### 7.5 Validate Pagination Functionality
**Steps:**
1. Click Next button
2. Verify page transition
3. Click Previous button
4. Click specific page number

**Expected Results:**
- Clicking Next loads next page of products
- Previous button becomes enabled after navigating away from page 1
- Page content updates with new products
- Current page indicator updates
- URL may update with page parameter
- Page scrolls to top of Best Sellers section after navigation

---

### 8. Cookie Consent Banner Validation

#### 8.1 Validate Cookie Banner Presence
**Steps:**
1. Navigate to landing page (clear cookies first)
2. Wait for page to fully load
3. Verify cookie consent banner appears

**Expected Results:**
- Cookie consent banner is visible on first visit
- Banner displays heading: "Welcome to Parts Center Online!"
- Banner contains privacy notice text
- Banner includes link to Privacy Notice
- Banner has "Accept" and "Decline" buttons
- Banner has close button (X icon)

#### 8.2 Validate Cookie Banner Content
**Steps:**
1. Read cookie banner text
2. Verify all required elements

**Expected Results:**
- Text explains cookie usage and tracking
- Text mentions Toyota Motor North America (TMNA)
- Text references dealer privacy notice
- Privacy Notice link is clickable and points to https://www.toyota.com/support/privacy-notice/
- "Cookie Consent Options" link is mentioned
- Text is readable with proper formatting

#### 8.3 Validate Cookie Banner Buttons
**Steps:**
1. Locate Accept and Decline buttons
2. Verify button styling

**Expected Results:**
- "Accept" button is prominently styled (primary color)
- "Decline" button is styled differently (secondary or outline style)
- Both buttons have cursor pointer on hover
- Buttons are easily clickable with adequate size
- Button text is clear and readable

---

### 9. Edge Cases and Negative Testing

#### 9.1 Validate Page Load with Slow Connection
**Steps:**
1. Throttle network connection to Slow 3G
2. Navigate to landing page
3. Observe loading behavior

**Expected Results:**
- Page displays loading indicators
- Critical content (header, hero) loads first
- Images load progressively
- Page does not appear broken during load
- No JavaScript errors occur
- Fallback content or placeholders are shown

#### 9.2 Validate Search with Special Characters
**Steps:**
1. Click search input
2. Type search query with special characters: "@#$%^&*()"
3. Press Enter

**Expected Results:**
- Field accepts special character input
- Search either handles characters gracefully or shows validation
- No JavaScript errors occur
- Page does not crash
- Appropriate message shown if no results (e.g., "No products found")

#### 9.3 Validate Search with Very Long Query
**Steps:**
1. Click search input
2. Type very long search string (200+ characters)
3. Press Enter

**Expected Results:**
- Field accepts input up to maximum length
- Field may show character limit
- Search executes without error
- Results page handles long query gracefully
- No layout breaking occurs

#### 9.4 Validate Carousel Auto-Advance
**Steps:**
1. Load landing page
2. Do not interact with carousel
3. Wait and observe for 5-10 seconds

**Expected Results:**
- Carousel automatically advances to next slide
- Transition is smooth
- Auto-advance continues to loop through all slides
- Pause button can stop auto-advance
- Manual navigation resets or maintains auto-advance timer

#### 9.5 Validate Product Card with Missing Image
**Steps:**
1. Inspect product cards
2. If image fails to load, verify fallback

**Expected Results:**
- Placeholder image is shown if product image fails
- Card layout does not break
- Alt text is still accessible
- Card remains clickable
- Other card elements are not affected

#### 9.6 Validate Page with Ad Blocker Enabled
**Steps:**
1. Enable ad blocker extension
2. Navigate to landing page
3. Verify page functionality

**Expected Results:**
- Page loads successfully
- Core functionality is not broken
- Product cards and images display
- Search and navigation work properly
- No console errors related to blocked content

#### 9.7 Validate Keyboard Navigation
**Steps:**
1. Navigate to landing page
2. Use Tab key to navigate through interactive elements
3. Use Enter/Space to activate elements

**Expected Results:**
- Focus indicator is visible on all interactive elements
- Tab order is logical (top to bottom, left to right)
- All buttons and links are keyboard accessible
- Dropdown menus can be opened with keyboard
- Carousel can be controlled with keyboard
- Search can be executed with Enter key
- No keyboard traps exist

#### 9.8 Validate Page with JavaScript Disabled
**Steps:**
1. Disable JavaScript in browser
2. Navigate to landing page
3. Verify basic functionality

**Expected Results:**
- Page displays basic content
- Images and text are visible
- Links are clickable (if using standard HTML links)
- Form submissions work (if using standard forms)
- Graceful degradation of interactive features
- Informative message may appear about JavaScript requirement

---

## Test Execution Notes

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge - latest versions)
- Stable internet connection
- Screen resolution: 1920x1080 recommended for desktop tests
- Mobile devices or emulators for responsive testing

### Test Data
- **Sample VIN**: Use a valid Toyota VIN for testing (e.g., 5TFUY5F13MX922447)
- **Sample Part Numbers**: PT206-35242-20, PT206-35241-20
- **Sample Search Terms**: floor mats, oil filters, brake pads, windshield wipers

### Success Criteria
- All layout elements render correctly across viewports
- All UI elements display expected attributes and styling
- Search functionality works for all supported input types
- Product cards display all required information accurately
- Navigation and interactions work without errors
- Page meets accessibility standards (keyboard navigation, focus indicators, alt text)

### Known Limitations
- Cookie consent banner behavior may vary based on user location and privacy settings
- Some product availability may change (pickup/shipping options)
- Dealer-specific information (Tustin Toyota) is user-dependent
- Best Sellers product list may be dynamically updated

### Browsers and Devices
**Desktop Browsers:**
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Mobile Devices:**
- iOS Safari (latest)
- Android Chrome (latest)

**Viewport Sizes:**
- Desktop: 1920x1080, 1366x768
- Tablet: 768x1024
- Mobile: 375x667, 414x896
