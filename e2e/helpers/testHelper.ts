import { Page } from '@playwright/test';

export class TestHelper {
  
  /**
   * Generate unique test data
   */
  static generateTestData() {
    const timestamp = Date.now();
    return {
      email: `test${timestamp}@example.com`,
      username: `user${timestamp}`,
      firstName: 'Test',
      lastName: 'User',
      password: 'Test123!',
      dateOfBirth: {
        day: '15',
        month: '06',
        year: '1990'
      }
    };
  }

  /**
   * Wait for navigation and ensure page is loaded
   */
  static async waitForNavigation(page: Page, url: string) {
    await page.waitForURL(url, { timeout: 10000 });
    await page.waitForLoadState('domcontentloaded');
  }

  /**
   * Clear and fill input field.
   * Uses a generous timeout to account for async step transitions.
   */
  static async fillInput(page: Page, selector: string, value: string) {
    const input = page.locator(selector);
    await input.waitFor({ state: 'visible', timeout: 15000 });
    await input.clear();
    await input.fill(value);
  }

  /**
   * Login helper for authenticated tests
   */
  static async login(page: Page, email: string, password: string) {
    await page.goto('/login');
    await this.fillInput(page, '#email', email);
    await this.fillInput(page, '#password', password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
  }

  /**
   * Complete registration flow.
   * Steps 0→1 and 3→4 hit the BFF for validation, so we allow extra wait time.
   */
  static async completeRegistration(page: Page, testData: any) {
    await page.goto('/register');
    await page.waitForTimeout(1000);

    // Step 0: Email (triggers check-email-exists API call)
    await this.fillInput(page, 'input[name="email"]', testData.email);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(3000);

    // Step 1: First Name
    await this.fillInput(page, 'input[name="name"]', testData.firstName);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(1000);

    // Step 2: Last Name  
    await this.fillInput(page, 'input[name="surname"]', testData.lastName);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(1000);

    // Step 3: Username (triggers check-username-exists API call)
    await this.fillInput(page, 'input[name="username"]', testData.username);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(3000);

    // Step 4: Password
    await this.fillInput(page, 'input[name="password"]', testData.password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(1000);

    // Step 5: Confirm Password
    await this.fillInput(page, 'input[name="repeatPassword"]', testData.password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(1000);

    // Step 6: Date of Birth
    await this.fillInput(page, 'input[name="dob"]', `${testData.dateOfBirth.year}-${testData.dateOfBirth.month}-${testData.dateOfBirth.day}`);
    
    // Submit registration
    await page.click('button[type="submit"]');
  }

  /**
   * Logout helper
   */
  static async logout(page: Page) {
    await page.goto('/logout');
    await page.waitForURL('/login', { timeout: 5000 });
  }

  /**
   * Take screenshot with timestamp
   */
  static async takeScreenshot(page: Page, name: string) {
    const timestamp = Date.now();
    await page.screenshot({ 
      path: `./test-results/${name}-${timestamp}.png`,
      fullPage: true 
    });
  }
}
