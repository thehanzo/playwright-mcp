# Toyota Parts Center Online - Search Functionality Tests

This directory contains automated Playwright tests for the Search Functionality validation (Section 4) of the Toyota Parts Center Online application.

## Test Structure

The tests follow the Page Object Model (POM) pattern:
- **Page Objects**: Located in `src/pages/`
- **Test Specs**: Located in `src/tests/tpco/`

### Page Objects

#### SearchPage (`src/pages/search.page.ts`)
Contains all selectors, methods, and helper functions for interacting with the search functionality:
- Search input field interactions
- Search submission methods (by Enter or button click)
- State validation helpers (focus, colors, visibility)
- URL and navigation helpers

## Test Cases

All test cases are based on the test plan in `toyota-parts-center-test-plan-landing-page.md`, Section 4: Search Functionality Validation.

### Test Files

1. **validate-search-input-field.spec.ts** (Test 4.1)
   - Validates search input field attributes
   - Verifies placeholder text
   - Checks combobox role for autocomplete support
   - Tests focusability and keyboard input
   - Validates visual styling (border, width)

2. **search-by-item-name.spec.ts** (Test 4.2)
   - Tests searching by item name (e.g., "floor mats")
   - Validates text input acceptance
   - Verifies navigation to results page
   - Checks for product listings in results

3. **search-by-part-number.spec.ts** (Test 4.3)
   - Tests searching by part number (e.g., "PT206-35242-20")
   - Validates alphanumeric input with hyphens
   - Verifies navigation to product/results page
   - Checks for specific product display

4. **search-by-vin.spec.ts** (Test 4.4)
   - Tests searching by VIN (e.g., "5TFUY5F13MX922447")
   - Validates 17-character VIN format
   - Verifies VIN-based product recommendations
   - Checks for vehicle compatibility information

5. **search-by-category-name.spec.ts** (Test 4.5)
   - Tests searching by category name (e.g., "oil filters")
   - Validates category name input
   - Verifies navigation to category/results page
   - Checks for category-specific products

6. **validate-search-field-focus-state.spec.ts** (Test 4.6)
   - Tests focus state behavior
   - Validates visual feedback on focus
   - Checks for border/background color changes
   - Verifies outline or shadow styling
   - Monitors autocomplete dropdown appearance

7. **validate-empty-search-submission.spec.ts** (Test 4.7)
   - Tests empty search submission behavior
   - Verifies no errors occur
   - Checks page stability
   - Validates graceful handling of empty queries

## Running the Tests

### Run All Search Tests
```bash
npx playwright test src/tests/tpco/
```

### Run a Specific Test
```bash
npx playwright test src/tests/tpco/search-by-item-name.spec.ts
```

### Run Tests in Headed Mode (with browser visible)
```bash
npx playwright test src/tests/tpco/ --headed
```

### Run Tests with Debug Mode
```bash
npx playwright test src/tests/tpco/ --debug
```

### Generate HTML Report
```bash
npx playwright test src/tests/tpco/
npx playwright show-report
```

## Test Design Principles

Following the generator agent guidelines:

1. **Page Object Model**: All page interactions are abstracted in the `SearchPage` class
2. **Clear Assertions**: All assertions are in the spec files, not in page objects
3. **Descriptive Comments**: Each test step is documented with comments matching the test plan
4. **Reusability**: Page object methods can be reused across multiple tests
5. **Maintainability**: Selectors are centralized in the page object

## Expected Results

All tests should:
- Navigate to https://autoparts.tustintoyota.com/
- Interact with the search functionality
- Validate expected behaviors per the test plan
- Assert results without causing test failures
- Handle edge cases gracefully

## Notes

- Some selectors may need adjustment based on actual DOM structure
- Tests assume a stable internet connection
- Tests target the production site at https://autoparts.tustintoyota.com/
- Autocomplete behavior is checked but not strictly enforced (implementation-dependent)

## Maintenance

When updating tests:
1. Update the `SearchPage` class if new selectors or methods are needed
2. Keep assertions in spec files
3. Maintain comment alignment with test plan steps
4. Follow the established naming conventions

## Dependencies

- `@playwright/test`: ^1.56.0

## Reference

- Test Plan: `toyota-parts-center-test-plan-landing-page.md` (Section 4)
- Seed Test: `seed.spec.ts`
