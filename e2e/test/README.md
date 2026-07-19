# E2E Test Scripts

This directory contains standalone test scripts that can be run independently using Node.js and Playwright.

## Test Files

### Authentication Tests
- `test-haxus-login.js` - Test login functionality for user haxus666@gmail.com
- `test-login.js` - General login test

### UI Component Tests
- `test-flag-switcher.js` - Test language flag switcher component across all languages
- `test-user-menu.js` - Test user menu functionality (avatar, dropdown, logout)
- `test-responsive-menu.js` - Test menu responsiveness on multiple device sizes (iPhone SE, iPhone 12, iPad, Desktop)
- `test-mobile-menu.js` - Focused test for mobile menu accessibility
- `test-mobile-no-duplicate.js` - Verify no duplicate flag switcher on mobile
- `test-menu-overflow.js` - Verify menu doesn't overflow viewport

### Integration Tests
- `test-integration-final.js` - Final integration test for frontend-BFF connection
- `test-j2t-integration.js` - Test J2T service integration
- `test-yahoo-finance.js` - Test Yahoo Finance backend integration
- `test-trade-advisor-simple.js` - Simple trade advisor functionality test
- `test-trade-advisor-realdata.js` - Trade advisor test with real data from Yahoo Finance

## Running Standalone Tests

These tests are standalone Node.js scripts. Run them with:

```bash
node e2e/test/test-<name>.js
```

Example:
```bash
node e2e/test/test-haxus-login.js
```

## Running Playwright Test Suite

For the full Playwright test suite (spec files in e2e/ directory), use:

```bash
# Run all tests
npm run test:e2e

# Or use playwright directly
npx playwright test

# Run specific test file
npx playwright test e2e/navigation.spec.ts

# Run with UI
npx playwright test --ui
```

## Test Results Summary

### Playwright Test Suite (72 tests total)

**Navigation Tests** (18 tests)
- ✅ 17 passed
- ❌ 1 failed (header navigation - element not visible)

**Authentication Tests** (21 tests)
- ✅ 19 passed
- ❌ 2 failed (registration flow - field timeout)

**Profile Tests** (10 tests)
- ✅ 10 passed
- ❌ 0 failed

**Settings Tests** (13 tests)
- ✅ 11 passed
- ❌ 2 failed (privacy section & integrations - elements not found)

**Integration Tests** (10 tests)
- ✅ 4 passed
- ❌ 6 failed (registration timeouts, BFF connection refused)

### Overall Results
- **Total: 72 tests**
- **Passed: 61 tests (84.7%)**
- **Failed: 11 tests (15.3%)**

### Common Issues
1. **Registration Flow**: Some tests fail on `input[name="name"]` visibility timeout
2. **BFF Connection**: Some tests get `ECONNREFUSED` on `localhost:3000` (IPv6 issue)
3. **Element Visibility**: A few tests fail on element visibility checks

### Prerequisites
- Frontend must be running on `http://localhost:8080`
- BFF must be running on `http://localhost:3000`
- Database must be initialized with test user accounts

## Test Coverage

The test suite covers:
- ✅ Navigation and routing
- ✅ Language switching (i18n)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Authentication (login, register, password reset)
- ✅ Profile management
- ✅ Settings management
- ✅ Form validation
- ✅ Error handling
- ✅ Session management
- ✅ API integration
- ✅ File uploads
- ✅ Performance metrics

## Notes

- All tests use headless mode by default
- Screenshots and videos are captured on failure
- Tests run sequentially (workers: 1) to avoid race conditions
- Test results are stored in `test-results/` directory
- HTML report is generated after test run
