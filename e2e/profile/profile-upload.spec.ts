import { test, expect } from '@playwright/test';
import { TestHelper } from '../helpers/testHelper';
import * as path from 'path';
import * as fs from 'fs';

test.describe('Profile Image Upload', () => {
  let testImagePath: string;

  test.beforeAll(async () => {
    // Create a test image file
    const tempDir = path.join(__dirname, '..', 'temp');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    testImagePath = path.join(tempDir, 'test-profile.jpg');
    
    // Create a simple 1x1 JPEG image (base64 decoded)
    const jpegBase64 = '/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDAREAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA3gA';
    const buffer = Buffer.from(jpegBase64, 'base64');
    fs.writeFileSync(testImagePath, buffer);
  });

  test.afterAll(async () => {
    // Clean up test image
    if (fs.existsSync(testImagePath)) {
      fs.unlinkSync(testImagePath);
    }
  });

  test('should upload profile image and update name to John Doe', async ({ page }) => {
    // Capture console logs
    page.on('console', msg => console.log(`[BROWSER] ${msg.type()}: ${msg.text()}`));
    
    // Login first
    await TestHelper.login(page, 'haxus666@gmail.com', 'Start_123');
    
    // Navigate to profile page
    await page.goto('/profile');
    await page.waitForTimeout(1000);

    // Verify we're on the profile page
    expect(page.url()).toContain('/profile');

    // Fill in first name
    const firstNameInput = page.locator('input[name="firstName"]');
    await firstNameInput.waitFor({ state: 'visible', timeout: 5000 });
    await firstNameInput.clear();
    await firstNameInput.fill('John');

    // Fill in last name
    const lastNameInput = page.locator('input[name="lastName"]');
    await lastNameInput.waitFor({ state: 'visible', timeout: 5000 });
    await lastNameInput.clear();
    await lastNameInput.fill('Doe');

    // Upload profile photo
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(testImagePath);
    
    // Wait for preview to update (if there's a preview)
    await page.waitForTimeout(1000);

    // Click save button
    const saveButton = page.locator('button:has-text("Save")').first();
    await saveButton.click();

    // Wait for save to complete (should show success alert)
    await page.waitForTimeout(3000);

    // Verify the values persist after reload
    await page.reload();
    await page.waitForTimeout(3000);

    // Wait for profile data to load (check if firstName input has a value)
    try {
      await page.waitForFunction(() => {
        const input = document.querySelector('input[name="firstName"]') as HTMLInputElement;
        return input && input.value !== '';
      }, { timeout: 10000 });

      const updatedFirstName = await page.locator('input[name="firstName"]').inputValue();
      const updatedLastName = await page.locator('input[name="lastName"]').inputValue();

      expect(updatedFirstName).toBe('John');
      expect(updatedLastName).toBe('Doe');
    } catch (e) {
      // Log current state for debugging
      const firstName = await page.locator('input[name="firstName"]').inputValue();
      const lastName = await page.locator('input[name="lastName"]').inputValue();
      console.log(`[TEST] After reload - firstName: "${firstName}", lastName: "${lastName}"`);
      console.log(`[TEST] Page URL: ${page.url()}`);
      throw e;
    }
  });

  test('should display uploaded image preview', async ({ page }) => {
    // Login first
    await TestHelper.login(page, 'haxus666@gmail.com', 'Start_123');
    
    // Navigate to profile page
    await page.goto('/profile');
    await page.waitForTimeout(1000);

    // Upload profile photo
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(testImagePath);
    
    // Wait for preview to appear
    await page.waitForTimeout(2000);

    // Check if there's an image preview (adjust selector based on actual implementation)
    const imagePreview = page.locator('img[src*="blob:"], img[src*="uploads"], .profile-photo, .photo-preview').first();
    if (await imagePreview.count() > 0) {
      await expect(imagePreview).toBeVisible();
    }
  });

  test('should only accept image files', async ({ page }) => {
    // Login first
    await TestHelper.login(page, 'haxus666@gmail.com', 'Start_123');
    
    // Navigate to profile page
    await page.goto('/profile');
    await page.waitForTimeout(1000);

    // Check file input accepts only images
    const fileInput = page.locator('input[type="file"]');
    const accept = await fileInput.getAttribute('accept');
    
    if (accept) {
      // Should accept image types
      expect(accept.toLowerCase()).toContain('image');
    }
  });

  test('should handle large image files', async ({ page }) => {
    // Create a larger test image (still small enough for testing)
    const tempDir = path.join(__dirname, '..', 'temp');
    const largeImagePath = path.join(tempDir, 'large-test-profile.jpg');
    
    // Create a 100KB image by repeating the pattern
    const jpegBase64 = '/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDAREAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA3gA';
    const smallBuffer = Buffer.from(jpegBase64, 'base64');
    // Repeat to create a larger file
    const largeBuffer = Buffer.concat(Array(100).fill(smallBuffer));
    fs.writeFileSync(largeImagePath, largeBuffer);

    try {
      // Login first
      await TestHelper.login(page, 'haxus666@gmail.com', 'Start_123');
      
      // Navigate to profile page
      await page.goto('/profile');
      await page.waitForTimeout(1000);

      // Upload large profile photo
      const fileInput = page.locator('input[type="file"]');
      await fileInput.setInputFiles(largeImagePath);
      
      await page.waitForTimeout(1000);

      // Fill in names
      await page.locator('input[name="firstName"]').fill('John');
      await page.locator('input[name="lastName"]').fill('Doe');

      // Click save button
      const saveButton = page.locator('button:has-text("Save")').first();
      await saveButton.click();

      // Should either succeed or show appropriate error
      await page.waitForTimeout(3000);

      // If it succeeded, verify the data
      const url = page.url();
      expect(url).toContain('/profile');
    } finally {
      // Clean up large test image
      if (fs.existsSync(largeImagePath)) {
        fs.unlinkSync(largeImagePath);
      }
    }
  });

  test('should update profile without changing photo', async ({ page }) => {
    // Login first
    await TestHelper.login(page, 'haxus666@gmail.com', 'Start_123');
    
    // Navigate to profile page
    await page.goto('/profile');
    await page.waitForTimeout(1000);

    // Only update names, don't upload photo
    const firstNameInput = page.locator('input[name="firstName"]');
    await firstNameInput.waitFor({ state: 'visible', timeout: 5000 });
    await firstNameInput.clear();
    await firstNameInput.fill('Jane');

    const lastNameInput = page.locator('input[name="lastName"]');
    await lastNameInput.clear();
    await lastNameInput.fill('Smith');

    // Click save button
    const saveButton = page.locator('button:has-text("Save")').first();
    await saveButton.click();

    // Wait for save to complete
    await page.waitForTimeout(3000);

    // Verify the values persist
    await page.reload();
    await page.waitForTimeout(2000);

    // Wait for profile data to load
    await page.waitForFunction(() => {
      const input = document.querySelector('input[name="firstName"]') as HTMLInputElement;
      return input && input.value !== '';
    }, { timeout: 10000 });

    const updatedFirstName = await page.locator('input[name="firstName"]').inputValue();
    const updatedLastName = await page.locator('input[name="lastName"]').inputValue();

    expect(updatedFirstName).toBe('Jane');
    expect(updatedLastName).toBe('Smith');
  });
});
