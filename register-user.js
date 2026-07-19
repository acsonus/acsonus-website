const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  console.log('=== Registering User ===');
  console.log('Email: a.s.alexeef@gmail.com');
  console.log('Password: Start_123\n');
  
  // Navigate to register page
  console.log('1. Navigating to register page...');
  await page.goto('http://localhost:8080/register', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  
  console.log('2. Page loaded:', page.url());
  
  // Step 1: Email
  console.log('\n--- Step 1: Email ---');
  const emailInput = page.locator('input[name="email"]').first();
  await emailInput.waitFor({ state: 'visible', timeout: 10000 });
  await emailInput.fill('a.s.alexeef@gmail.com');
  console.log('✓ Email entered');
  
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(2000);
  
  // Step 2: First Name
  console.log('\n--- Step 2: First Name ---');
  const nameInput = page.locator('input[name="name"]').first();
  await nameInput.waitFor({ state: 'visible', timeout: 10000 });
  await nameInput.fill('Alexander');
  console.log('✓ First name entered');
  
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(1500);
  
  // Step 3: Last Name
  console.log('\n--- Step 3: Last Name ---');
  const surnameInput = page.locator('input[name="surname"]').first();
  await surnameInput.waitFor({ state: 'visible', timeout: 10000 });
  await surnameInput.fill('Alexeef');
  console.log('✓ Last name entered');
  
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(1500);
  
  // Step 4: Username
  console.log('\n--- Step 4: Username ---');
  const usernameInput = page.locator('input[name="username"]').first();
  await usernameInput.waitFor({ state: 'visible', timeout: 10000 });
  await usernameInput.fill('alexeef');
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
  await dobInput.fill('1990-01-01'); // Format: YYYY-MM-DD for date input
  console.log('✓ Date of birth entered');
  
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
    console.log('Check your email for verification link');
  } else if (finalUrl.includes('/dashboard') || finalUrl.includes('/login')) {
    console.log('✅ REGISTRATION SUCCESSFUL - Redirected to', finalUrl);
  } else if (finalUrl.includes('/register')) {
    console.log('⚠️  Still on register page - check for errors');
    const bodyText = await page.locator('body').textContent();
    console.log('Page content:', bodyText.substring(0, 500));
  } else {
    console.log('⚠️  Unexpected redirect to:', finalUrl);
  }
  
  // Take screenshot
  await page.screenshot({ path: '/tmp/registration-result.png', fullPage: true });
  console.log('\nScreenshot saved to: /tmp/registration-result.png');
  
  await page.waitForTimeout(2000);
  await browser.close();
})();
