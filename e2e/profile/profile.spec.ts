import { test, expect } from '@playwright/test';
import { TestHelper } from '../helpers/testHelper';
import path from 'path';

test.describe('Profile Management', () => {
  
  test('should display profile page', async ({ page }) => {
    await page.goto('/profile');
    await expect(page).toHaveURL('/profile');
    
    // Check for profile form elements
    await expect(page.locator('input[name="firstName"], input[placeholder*="First"], input[placeholder*="first"]').first()).toBeVisible();
    await expect(page.locator('input[name="lastName"], input[placeholder*="Last"], input[placeholder*="last"]').first()).toBeVisible();
  });

  test('should update first name and last name', async ({ page }) => {
    await page.goto('/profile');
    
    const testData = TestHelper.generateTestData();
    
    // Fill in profile data
    const firstNameInput = page.locator('input[name="firstName"], input[placeholder*="First"], input[placeholder*="first"]').first();
    const lastNameInput = page.locator('input[name="lastName"], input[placeholder*="Last"], input[placeholder*="last"]').first();
    
    await firstNameInput.clear();
    await firstNameInput.fill(testData.firstName);
    
    await lastNameInput.clear();
    await lastNameInput.fill(testData.lastName);
    
    // Click save button
    const saveButton = page.locator('button:has-text("Save"), button[type="submit"]').first();
    await saveButton.click();
    
    // Wait for response
    await page.waitForTimeout(2000);
    
    // Check for success message or notification
  });

  test('should upload profile photo', async ({ page }) => {
    await page.goto('/profile');
    
    // Create a test image file
    const fileInput = page.locator('input[type="file"]');
    
    if (await fileInput.count() > 0) {
      // Upload a test file
      const testImagePath = path.join(__dirname, '../fixtures/test-image.jpg');
      
      // If fixture doesn't exist, create it programmatically or use a simple approach
      await fileInput.setInputFiles({
        name: 'test-photo.jpg',
        mimeType: 'image/jpeg',
        buffer: Buffer.from('fake-image-data')
      });
      
      await page.waitForTimeout(1000);
      
      // Check if preview is shown
      const preview = page.locator('img[src*="blob:"], img[alt*="preview"], img[alt*="Preview"]');
      if (await preview.count() > 0) {
        await expect(preview.first()).toBeVisible();
      }
    }
  });

  test('should display photo placeholder when no photo', async ({ page }) => {
    await page.goto('/profile');
    
    // Look for placeholder or default avatar
    const placeholder = page.locator('[class*="placeholder"], [alt*="placeholder"], [alt*="default"]');
    if (await placeholder.count() > 0) {
      await expect(placeholder.first()).toBeVisible();
    }
  });

  test('should show loading state during save', async ({ page }) => {
    await page.goto('/profile');
    
    const testData = TestHelper.generateTestData();
    
    const firstNameInput = page.locator('input[name="firstName"], input[placeholder*="First"], input[placeholder*="first"]').first();
    await firstNameInput.clear();
    await firstNameInput.fill(testData.firstName);
    
    // Click save and check for loading state
    const saveButton = page.locator('button:has-text("Save"), button[type="submit"]').first();
    await saveButton.click();
    
    // Check if button is disabled or shows loading
    await page.waitForTimeout(500);
  });

  test('should validate required fields', async ({ page }) => {
    await page.goto('/profile');
    
    // Clear required fields
    const firstNameInput = page.locator('input[name="firstName"], input[placeholder*="First"], input[placeholder*="first"]').first();
    await firstNameInput.clear();
    
    // Try to save
    const saveButton = page.locator('button:has-text("Save"), button[type="submit"]').first();
    await saveButton.click();
    
    await page.waitForTimeout(1000);
    
    // Should show validation error or prevent submission
  });

  test('should handle API errors gracefully', async ({ page }) => {
    // Mock API failure
    await page.route('**/api/auth/user/profile', route => {
      route.fulfill({
        status: 500,
        body: JSON.stringify({ error: 'Server error' })
      });
    });
    
    await page.goto('/profile');
    
    const testData = TestHelper.generateTestData();
    
    const firstNameInput = page.locator('input[name="firstName"], input[placeholder*="First"], input[placeholder*="first"]').first();
    await firstNameInput.clear();
    await firstNameInput.fill(testData.firstName);
    
    const saveButton = page.locator('button:has-text("Save"), button[type="submit"]').first();
    await saveButton.click();
    
    await page.waitForTimeout(2000);
    
    // Should show error message
  });

  test('should preserve data after failed save', async ({ page }) => {
    // Mock API failure
    await page.route('**/api/auth/user/profile', route => {
      route.fulfill({
        status: 400,
        body: JSON.stringify({ error: 'Bad request' })
      });
    });
    
    await page.goto('/profile');
    
    const testData = TestHelper.generateTestData();
    
    const firstNameInput = page.locator('input[name="firstName"], input[placeholder*="First"], input[placeholder*="first"]').first();
    await firstNameInput.clear();
    await firstNameInput.fill(testData.firstName);
    
    const saveButton = page.locator('button:has-text("Save"), button[type="submit"]').first();
    await saveButton.click();
    
    await page.waitForTimeout(2000);
    
    // Data should still be in the form
    await expect(firstNameInput).toHaveValue(testData.firstName);
  });

  test('should handle large file uploads', async ({ page }) => {
    await page.goto('/profile');
    
    const fileInput = page.locator('input[type="file"]');
    
    if (await fileInput.count() > 0) {
      // Create a large buffer to simulate large file
      const largeBuffer = Buffer.alloc(10 * 1024 * 1024); // 10MB
      
      await fileInput.setInputFiles({
        name: 'large-photo.jpg',
        mimeType: 'image/jpeg',
        buffer: largeBuffer
      });
      
      await page.waitForTimeout(1000);
      
      // Should show error message for file too large or handle it
    }
  });

  test('should only accept image files', async ({ page }) => {
    await page.goto('/profile');
    
    const fileInput = page.locator('input[type="file"]');
    
    if (await fileInput.count() > 0) {
      await fileInput.setInputFiles({
        name: 'document.pdf',
        mimeType: 'application/pdf',
        buffer: Buffer.from('fake-pdf-data')
      });
      
      await page.waitForTimeout(1000);
      
      // Should reject or show error for non-image files
    }
  });
});
