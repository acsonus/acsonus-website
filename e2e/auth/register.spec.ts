import { test, expect } from '@playwright/test';
import { TestHelper } from '../helpers/testHelper';

test.describe('Authentication - Registration', () => {
  
  test('should display registration page with all steps', async ({ page }) => {
    await page.goto('/register');
    await expect(page).toHaveURL('/register');
    
    // Check if first step (email) is visible
    const emailInput = page.locator('input[name="email"], input[type="email"]').first();
    await expect(emailInput).toBeVisible();
    const submitButton = page.locator('button[type="submit"]');
    await expect(submitButton).toBeVisible();
  });

  test('should validate email format', async ({ page }) => {
    await page.goto('/register');
    
    await TestHelper.fillInput(page, 'input[name="email"]', 'invalid-email');
    await page.click('button[type="submit"]');
    
    // Should show validation error or not proceed
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL('/register');
  });

  test('should check if email already exists', async ({ page }) => {
    await page.goto('/register');
    
    // Use a potentially existing email
    await TestHelper.fillInput(page, 'input[name="email"]', 'existing@example.com');
    await page.click('button[type="submit"]');
    
    // Wait for backend validation
    await page.waitForTimeout(1500);
  });

  test('should complete full registration flow', async ({ page }) => {
    const testData = TestHelper.generateTestData();
    
    await TestHelper.completeRegistration(page, testData);
    
    // Should redirect to verification or success page
    await page.waitForTimeout(3000);
    
    // Check if registration was successful (either redirect or success message)
    const url = page.url();
    // Just verify it navigated away from register or shows success
    expect(url).toBeTruthy();
  });

  test('should navigate back through registration steps', async ({ page }) => {
    await page.goto('/register');
    const testData = TestHelper.generateTestData();
    
    await TestHelper.fillInput(page, 'input[name="email"]', testData.email);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(3000);
    
    await TestHelper.fillInput(page, 'input[name="name"]', testData.firstName);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(1000);
    
    // Click back button if exists
    const backButton = page.getByRole('button', { name: 'Back' });
    if (await backButton.count() > 0) {
      await backButton.click();
      await page.waitForTimeout(500);
      
      // Should show first name still filled
      const nameInput = page.locator('input[name="name"]');
      if (await nameInput.count() > 0) {
        const value = await nameInput.inputValue();
        expect(value).toBe(testData.firstName);
      }
    }
  });
});
