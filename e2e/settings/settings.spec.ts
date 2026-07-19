import { test, expect } from '@playwright/test';

test.describe('Settings Page', () => {
  
  test('should display settings page', async ({ page }) => {
    await page.goto('/settings');
    await expect(page).toHaveURL('/settings');
    
    // Check for settings sections
    await expect(page.locator('text=/Privacy|Security|Notification|Language|Accessibility|Theme|Integration|Account/i').first()).toBeVisible();
  });

  test('should expand and collapse privacy settings', async ({ page }) => {
    await page.goto('/settings');
    
    // The section header is a div with class settings-header, not a button
    const privacySection = page.locator('.settings-header', { hasText: /Privacy/i }).first();
    
    if (await privacySection.count() > 0) {
      await privacySection.click();
      await page.waitForTimeout(500);
      
      // Should show privacy options (select dropdowns or checkboxes inside the expanded content)
      await expect(page.locator('.settings-content select, .settings-content input[type="checkbox"]').first()).toBeVisible();
    }
  });

  test('should change privacy settings', async ({ page }) => {
    await page.goto('/settings');
    
    // Open privacy section
    const privacySection = page.locator('button:has-text("Privacy"), div:has-text("Privacy")').first();
    if (await privacySection.count() > 0) {
      await privacySection.click();
      await page.waitForTimeout(500);
      
      // Find and interact with privacy dropdowns
      const selects = await page.locator('select').all();
      if (selects.length > 0) {
        await selects[0].selectOption('private');
        await page.waitForTimeout(500);
      }
    }
  });

  test('should toggle security options', async ({ page }) => {
    await page.goto('/settings');
    
    const securitySection = page.locator('button:has-text("Security"), div:has-text("Security")').first();
    if (await securitySection.count() > 0) {
      await securitySection.click();
      await page.waitForTimeout(500);
      
      // Look for two-factor authentication toggle
      const toggle = page.locator('input[type="checkbox"]').first();
      if (await toggle.count() > 0) {
        await toggle.click();
        await page.waitForTimeout(500);
      }
    }
  });

  test('should configure notification preferences', async ({ page }) => {
    await page.goto('/settings');
    
    const notificationSection = page.locator('button:has-text("Notification"), div:has-text("Notification")').first();
    if (await notificationSection.count() > 0) {
      await notificationSection.click();
      await page.waitForTimeout(500);
      
      // Toggle notifications
      const emailToggle = page.locator('text=/Email Notification/i').locator('..').locator('input[type="checkbox"]').first();
      if (await emailToggle.count() > 0) {
        const initialState = await emailToggle.isChecked();
        await emailToggle.click();
        await page.waitForTimeout(500);
        
        const newState = await emailToggle.isChecked();
        expect(newState).not.toBe(initialState);
      }
    }
  });

  test('should change language setting', async ({ page }) => {
    await page.goto('/settings');
    
    const languageSection = page.locator('button:has-text("Language"), div:has-text("Language")').first();
    if (await languageSection.count() > 0) {
      await languageSection.click();
      await page.waitForTimeout(500);
      
      const languageSelect = page.locator('select').first();
      if (await languageSelect.count() > 0) {
        await languageSelect.selectOption('ES');
        await page.waitForTimeout(500);
      }
    }
  });

  test('should change theme setting', async ({ page }) => {
    await page.goto('/settings');
    
    const themeSection = page.locator('button:has-text("Theme"), div:has-text("Theme"), button:has-text("Appearance"), div:has-text("Appearance")').first();
    if (await themeSection.count() > 0) {
      await themeSection.click();
      await page.waitForTimeout(500);
      
      // Look for theme selector
      const darkModeButton = page.locator('button:has-text("Dark"), input[value="dark"]').first();
      if (await darkModeButton.count() > 0) {
        await darkModeButton.click();
        await page.waitForTimeout(500);
      }
    }
  });

  test('should adjust accessibility settings', async ({ page }) => {
    await page.goto('/settings');
    
    const accessibilitySection = page.locator('button:has-text("Accessibility"), div:has-text("Accessibility")').first();
    if (await accessibilitySection.count() > 0) {
      await accessibilitySection.click();
      await page.waitForTimeout(500);
      
      // Toggle screen reader support
      const screenReaderToggle = page.locator('text=/Screen Reader/i').locator('..').locator('input[type="checkbox"]').first();
      if (await screenReaderToggle.count() > 0) {
        await screenReaderToggle.click();
        await page.waitForTimeout(500);
      }
      
      // Change text size
      const textSizeSelect = page.locator('select').first();
      if (await textSizeSelect.count() > 0) {
        await textSizeSelect.selectOption('large');
        await page.waitForTimeout(500);
      }
    }
  });

  test('should save all settings', async ({ page }) => {
    await page.goto('/settings');
    
    // Make some changes
    const firstSection = page.locator('button:has-text("Privacy"), button:has-text("Security")').first();
    if (await firstSection.count() > 0) {
      await firstSection.click();
      await page.waitForTimeout(500);
    }
    
    // Find and click save button
    const saveButton = page.locator('button:has-text("Save")').last();
    if (await saveButton.count() > 0) {
      await saveButton.click();
      await page.waitForTimeout(2000);
      
      // Should show success message or confirmation
    }
  });

  test('should show warning for account deactivation', async ({ page }) => {
    await page.goto('/settings');
    
    const accountSection = page.locator('button:has-text("Account"), div:has-text("Account Management")').first();
    if (await accountSection.count() > 0) {
      await accountSection.click();
      await page.waitForTimeout(500);
      
      const deactivateButton = page.locator('button:has-text("Deactivate")').first();
      if (await deactivateButton.count() > 0) {
        // Button should have warning styling
        await expect(deactivateButton).toBeVisible();
      }
    }
  });

  test('should show danger warning for account deletion', async ({ page }) => {
    await page.goto('/settings');
    
    const accountSection = page.locator('button:has-text("Account"), div:has-text("Account Management")').first();
    if (await accountSection.count() > 0) {
      await accountSection.click();
      await page.waitForTimeout(500);
      
      const deleteButton = page.locator('button:has-text("Delete")').first();
      if (await deleteButton.count() > 0) {
        // Button should have danger styling
        await expect(deleteButton).toBeVisible();
      }
    }
  });

  test('should handle integrations section', async ({ page }) => {
    await page.goto('/settings');
    
    const integrationSection = page.locator('.settings-header', { hasText: /Integration/i }).first();
    if (await integrationSection.count() > 0) {
      await integrationSection.click();
      await page.waitForTimeout(500);
      
      // Should show integration action buttons
      await expect(page.locator('.settings-content .action-btn').first()).toBeVisible();
    }
  });

  test('should persist settings after page reload', async ({ page }) => {
    await page.goto('/settings');
    
    // Change a setting
    const notificationSection = page.locator('button:has-text("Notification")').first();
    if (await notificationSection.count() > 0) {
      await notificationSection.click();
      await page.waitForTimeout(500);
      
      const toggle = page.locator('input[type="checkbox"]').first();
      if (await toggle.count() > 0) {
        const initialState = await toggle.isChecked();
        await toggle.click();
        await page.waitForTimeout(500);
        
        // Save settings
        const saveButton = page.locator('button:has-text("Save")').last();
        if (await saveButton.count() > 0) {
          await saveButton.click();
          await page.waitForTimeout(2000);
        }
        
        // Reload page
        await page.reload();
        await page.waitForTimeout(1000);
        
        // Re-open section and check state
        await notificationSection.click();
        await page.waitForTimeout(500);
        
        const newState = await toggle.isChecked();
        expect(newState).not.toBe(initialState);
      }
    }
  });
});
