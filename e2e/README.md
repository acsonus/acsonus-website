# E2E Testing with Playwright

This directory contains comprehensive end-to-end tests for the frontend and BFF service using Playwright.

## Test Structure

```
e2e/
├── auth/
│   ├── register.spec.ts      # Registration flow tests
│   └── login.spec.ts          # Login, logout, password reset tests
├── profile/
│   └── profile.spec.ts        # Profile update and photo upload tests
├── settings/
│   └── settings.spec.ts       # Settings page tests
├── helpers/
│   └── testHelper.ts          # Shared test utilities
├── navigation.spec.ts         # Navigation, routing, and responsive tests
└── integration.spec.ts        # Complete user journey tests
```

## Test Coverage

### Authentication Tests
- ✅ Registration (8-step flow with validation)
- ✅ Login/Logout
- ✅ Email verification
- ✅ Password reset
- ✅ New password creation
- ✅ Form validation (email, password, age)

### Profile Management Tests
- ✅ Profile data update (firstName, lastName)
- ✅ Photo upload and preview
- ✅ File type validation
- ✅ File size validation
- ✅ Loading states
- ✅ Error handling

### Settings Tests
- ✅ Privacy settings
- ✅ Security options
- ✅ Notification preferences
- ✅ Language selection
- ✅ Theme switching
- ✅ Accessibility options
- ✅ Account management
- ✅ Settings persistence

### Navigation Tests
- ✅ All major routes
- ✅ 404 handling
- ✅ Header/Footer navigation
- ✅ Language switching
- ✅ Responsive design (mobile/tablet/desktop)

### Integration Tests
- ✅ Complete user journey
- ✅ Session management
- ✅ BFF API endpoints
- ✅ File upload to BFF
- ✅ Error handling
- ✅ Data persistence

## Running Tests

### Prerequisites
1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

3. Start the frontend and BFF services:
   ```bash
   # Terminal 1: Start BFF
   cd ../bff
   npm run dev

   # Terminal 2: Start Frontend
   cd ../frontend
   npm start
   ```

### Run All Tests
```bash
npm run test:e2e
```

### Run Tests in Headed Mode (with browser UI)
```bash
npm run test:e2e:headed
```

### Run Tests in UI Mode (interactive)
```bash
npm run test:e2e:ui
```

### Debug Tests
```bash
npm run test:e2e:debug
```

### Run Tests in Specific Browser
```bash
npm run test:e2e:chromium
npm run test:e2e:firefox
npm run test:e2e:webkit
```

### View Test Report
```bash
npm run test:e2e:report
```

## Test Configuration

Configuration is in `playwright.config.ts`:

- **Base URL**: http://localhost:8080
- **Browsers**: Chromium, Firefox, WebKit
- **Workers**: 1 (sequential execution)
- **Retries**: 2 (in CI), 0 (locally)
- **Trace**: On first retry
- **Screenshots**: On failure only
- **Video**: Retained on failure

## Test Helpers

The `TestHelper` class provides utilities:

- `generateTestData()`: Create unique test user data
- `waitForNavigation()`: Wait for page navigation
- `fillInput()`: Clear and fill form inputs
- `login()`: Authenticate user
- `completeRegistration()`: Full registration flow
- `logout()`: Log out user
- `takeScreenshot()`: Capture screenshots

## Writing New Tests

### Example Test

```typescript
import { test, expect } from '@playwright/test';
import { TestHelper } from './helpers/testHelper';

test.describe('My Feature', () => {
  
  test('should do something', async ({ page }) => {
    await page.goto('/my-page');
    
    // Your test logic
    await expect(page.locator('h1')).toHaveText('My Page');
  });
});
```

### Best Practices

1. **Use Test Helpers**: Leverage shared utilities for common actions
2. **Generate Unique Data**: Use `TestHelper.generateTestData()` for test users
3. **Wait Appropriately**: Use `page.waitForTimeout()` or better, `page.waitForSelector()`
4. **Handle Flakiness**: Add proper waits and use retry logic
5. **Clean Up**: Tests should not depend on other tests' state
6. **Test Isolation**: Each test should be independent

## BFF Integration

Tests validate both frontend and BFF endpoints:

### Tested BFF Endpoints
- `POST /api/auth/check-email-exists` - Email validation
- `POST /api/auth/check-username-exists` - Username validation
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/reset-password` - Password reset request
- `POST /api/auth/new-password` - Password update
- `POST /api/auth/user/profile` - Profile update (with file upload)
- `GET /api/auth/user-profile` - Get user profile

## Continuous Integration

For CI/CD pipelines:

```yaml
- name: Install dependencies
  run: npm ci

- name: Install Playwright Browsers
  run: npx playwright install --with-deps

- name: Run Playwright tests
  run: npm run test:e2e
  
- name: Upload test results
  uses: actions/upload-artifact@v3
  if: always()
  with:
    name: playwright-report
    path: playwright-report/
```

## Troubleshooting

### Tests Failing?

1. **Check Services**: Ensure frontend and BFF are running
2. **Check Ports**: Frontend on 8080, BFF on 3000
3. **Clear Data**: Remove test database entries
4. **Update Browsers**: `npx playwright install`
5. **Check Logs**: View browser console in headed mode

### Common Issues

**Port Already in Use**
```bash
# Kill process on port 8080
lsof -ti:8080 | xargs kill -9
```

**Database Locked**
```bash
# Stop BFF and restart
cd ../bff
npm run dev
```

**Flaky Tests**
- Increase timeouts in tests
- Add explicit waits
- Check network conditions

## Test Results

After running tests, view the HTML report:
```bash
npm run test:e2e:report
```

Reports include:
- Test execution status
- Screenshots of failures
- Video recordings
- Trace files for debugging

## Coverage Summary

| Feature | Tests | Status |
|---------|-------|--------|
| Registration | 8 | ✅ |
| Login | 6 | ✅ |
| Password Reset | 3 | ✅ |
| Email Verification | 3 | ✅ |
| Profile Update | 10 | ✅ |
| Settings | 13 | ✅ |
| Navigation | 8 | ✅ |
| Integration | 10 | ✅ |
| **Total** | **61** | **✅** |

## Future Enhancements

- [ ] Visual regression testing
- [ ] API mocking for isolated frontend tests
- [ ] Performance testing
- [ ] Accessibility (a11y) testing
- [ ] Mobile-specific tests
- [ ] Load testing
- [ ] Security testing

## Support

For issues or questions:
1. Check test output and screenshots
2. Review Playwright documentation: https://playwright.dev
3. Contact the development team
