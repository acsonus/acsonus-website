const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  console.log('=== Registering New User ===');
  console.log('Email: haxus666@gmail.com');
  console.log('Password: Start_123');
  console.log('DOB: 01.01.1985\n');
  
  // Navigate to register page
  console.log('1. Navigating to register page...');
  await page.goto('http://localhost:8080/register', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  
  console.log('2. Page loaded:', page.url());
  
  // Step 1: Email
  console.log('\n--- Step 1: Email ---');
  const emailInput = page.locator('input[name="email"]').first();
  await emailInput.waitFor({ state: 'visible', timeout: 10000 });
  await emailInput.fill('haxus666@gmail.com');
  console.log('✓ Email entered');
  
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(2000);
  
  // Step 2: First Name
  console.log('\n--- Step 2: First Name ---');
  const nameInput = page.locator('input[name="name"]').first();
  await nameInput.waitFor({ state: 'visible', timeout: 10000 });
  await nameInput.fill('Haxus');
  console.log('✓ First name entered');
  
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(1500);
  
  // Step 3: Last Name
  console.log('\n--- Step 3: Last Name ---');
  const surnameInput = page.locator('input[name="surname"]').first();
  await surnameInput.waitFor({ state: 'visible', timeout: 10000 });
  await surnameInput.fill('User');
  console.log('✓ Last name entered');
  
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(1500);
  
  // Step 4: Username
  console.log('\n--- Step 4: Username ---');
  const usernameInput = page.locator('input[name="username"]').first();
  await usernameInput.waitFor({ state: 'visible', timeout: 10000 });
  await usernameInput.fill('haxus666');
  console.log('✓ Username entered');
  
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(2000);
  
  // Step 5: Password
  console.log('\n--- Step 5: Password ---');
  const passwordInput = page.locator('input[name="password"]').first();
  await passwordInput.waitFor({ state: 'visible', timeout: 10000 });
  await passwordInput.fill('Start_123');
  console.log('✓ Password entered');
  
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(1500);
  
  // Step 6: Repeat Password
  console.log('\n--- Step 6: Repeat Password ---');
  const repeatPasswordInput = page.locator('input[name="repeatPassword"]').first();
  await repeatPasswordInput.waitFor({ state: 'visible', timeout: 10000 });
  await repeatPasswordInput.fill('Start_123');
  console.log('✓ Password confirmation entered');
  
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(1500);
  
  // Step 7: Date of Birth
  console.log('\n--- Step 7: Date of Birth ---');
  const dobInput = page.locator('input[name="dob"]').first();
  await dobInput.waitFor({ state: 'visible', timeout: 10000 });
  await dobInput.fill('1985-01-01'); // Format: YYYY-MM-DD
  console.log('✓ Date of birth entered (01.01.1985)');
  
  // Submit registration
  console.log('\n--- Submitting Registration ---');
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(3000);
  
  // Check result
  const finalUrl = page.url();
  console.log('\n=== Registration Result ===');
  console.log('Final URL:', finalUrl);
  
  if (finalUrl.includes('/verify-email')) {
    console.log('✅ REGISTRATION SUCCESSFUL - Email verification required');
  } else if (finalUrl.includes('/dashboard') || finalUrl.includes('/login')) {
    console.log('✅ REGISTRATION SUCCESSFUL - Redirected to', finalUrl);
  } else if (finalUrl.includes('/register')) {
    console.log('⚠️  Still on register page - check for errors');
  } else {
    console.log('✅ REGISTRATION SUCCESSFUL - Redirected to home');
  }
  
  await page.waitForTimeout(2000);
  
  console.log('\n=== Now Checking Gmail for Verification Email ===');
  
  // Open new tab for Gmail
  const gmailPage = await browser.newPage();
  
  console.log('\n1. Navigating to Gmail...');
  await gmailPage.goto('https://mail.google.com/', { waitUntil: 'networkidle' });
  await gmailPage.waitForTimeout(3000);
  
  // Check if already logged in or need to login
  const currentUrl = gmailPage.url();
  
  if (currentUrl.includes('accounts.google.com') || currentUrl.includes('signin')) {
    console.log('2. Logging into Gmail...');
    
    // Enter email
    const gmailEmailInput = gmailPage.locator('input[type="email"]').first();
    if (await gmailEmailInput.isVisible({ timeout: 5000 }).catch(() => false)) {
      await gmailEmailInput.fill('haxus666@gmail.com');
      console.log('   ✓ Email entered');
      await gmailPage.keyboard.press('Enter');
      await gmailPage.waitForTimeout(3000);
    }
    
    // Enter password
    const gmailPasswordInput = gmailPage.locator('input[type="password"]').first();
    if (await gmailPasswordInput.isVisible({ timeout: 5000 }).catch(() => false)) {
      await gmailPasswordInput.fill('New_Year_2022');
      console.log('   ✓ Password entered');
      await gmailPage.keyboard.press('Enter');
      await gmailPage.waitForTimeout(5000);
    }
  }
  
  console.log('\n3. Looking for verification email...');
  await gmailPage.waitForTimeout(3000);
  
  // Look for verification email
  const emailSubject = await gmailPage.locator('span:has-text("Verify"), span:has-text("verify"), span:has-text("Verification"), span:has-text("verification"), span:has-text("Activate"), span:has-text("activate")').first();
  
  if (await emailSubject.isVisible({ timeout: 10000 }).catch(() => false)) {
    console.log('   ✓ Verification email found!');
    await emailSubject.click();
    await gmailPage.waitForTimeout(3000);
    
    // Look for verification link in email
    console.log('\n4. Looking for verification link...');
    const verifyLink = await gmailPage.locator('a:has-text("Verify"), a:has-text("verify"), a:has-text("Activate"), a:has-text("activate"), a[href*="verify"]').first();
    
    if (await verifyLink.isVisible({ timeout: 5000 }).catch(() => false)) {
      console.log('   ✓ Verification link found!');
      
      // Get the verification link
      const verificationUrl = await verifyLink.getAttribute('href');
      console.log('   Verification URL:', verificationUrl);
      
      // Click the link
      console.log('\n5. Clicking verification link...');
      await verifyLink.click();
      await gmailPage.waitForTimeout(5000);
      
      console.log('✅ VERIFICATION COMPLETE');
    } else {
      console.log('⚠️  Verification link not found in email');
    }
  } else {
    console.log('⚠️  Verification email not found yet');
    console.log('   It may take a few moments to arrive');
  }
  
  // Take screenshot
  await gmailPage.screenshot({ path: '/tmp/gmail-verification.png', fullPage: true });
  console.log('\nScreenshot saved to: /tmp/gmail-verification.png');
  
  await gmailPage.waitForTimeout(3000);
  
  console.log('\n=== Process Complete ===');
  console.log('Please check if account is now activated');
  
  await browser.close();
})();
