const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  console.log('=== Testing Login ===');
  console.log('Email: a.s.alexeef@gmail.com');
  console.log('Password: Start_123\n');
  
  // Capture console messages
  page.on('console', msg => {
    if (msg.type() === 'error' || msg.type() === 'warning') {
      console.log(`[${msg.type().toUpperCase()}]`, msg.text());
    }
  });
  
  // Navigate to login page
  console.log('1. Navigating to login page...');
  await page.goto('http://localhost:8080/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000); // Wait for React to render
  
  console.log('2. Page loaded:', page.url());
  
  // Find and fill email field
  console.log('3. Looking for email input...');
  const emailInput = page.locator('#email, input[name="email"], input[type="email"]').first();
  await emailInput.waitFor({ state: 'visible', timeout: 10000 });
  console.log('   ✓ Email input found');
  
  console.log('4. Filling email...');
  await emailInput.fill('a.s.alexeef@gmail.com');
  
  // Find and fill password field
  console.log('5. Looking for password input...');
  const passwordInput = page.locator('#password, input[name="password"], input[type="password"]').first();
  await passwordInput.waitFor({ state: 'visible', timeout: 10000 });
  console.log('   ✓ Password input found');
  
  console.log('6. Filling password...');
  await passwordInput.fill('Start_123');
  
  // Click submit button
  console.log('7. Looking for submit button...');
  const submitButton = page.locator('button[type="submit"]').first();
  await submitButton.waitFor({ state: 'visible', timeout: 10000 });
  console.log('   ✓ Submit button found');
  
  console.log('8. Clicking submit...');
  await submitButton.click();
  
  // Wait for response
  console.log('9. Waiting for response...');
  await page.waitForTimeout(3000);
  
  // Check URL after login attempt
  const finalUrl = page.url();
  console.log('\n=== Login Result ===');
  console.log('Final URL:', finalUrl);
  
  // Check for error messages
  const errorMessages = await page.locator('[class*="error"], [class*="Error"], .MuiAlert-root').allTextContents();
  if (errorMessages.length > 0) {
    console.log('Error messages found:', errorMessages);
  }
  
  // Check if redirected to dashboard or still on login
  if (finalUrl.includes('/dashboard')) {
    console.log('✅ LOGIN SUCCESSFUL - Redirected to dashboard');
  } else if (finalUrl.includes('/login')) {
    console.log('❌ LOGIN FAILED - Still on login page');
    
    // Try to capture any error messages
    const bodyText = await page.locator('body').textContent();
    if (bodyText.toLowerCase().includes('invalid') || bodyText.toLowerCase().includes('error')) {
      console.log('Error text found on page');
    }
  } else {
    console.log('⚠️  UNKNOWN STATE - Redirected to:', finalUrl);
  }
  
  // Check localStorage for logged in status
  const loggedIn = await page.evaluate(() => localStorage.getItem('loggedIn'));
  console.log('LocalStorage loggedIn:', loggedIn);
  
  // Take screenshot
  await page.screenshot({ path: '/tmp/login-test.png', fullPage: true });
  console.log('\nScreenshot saved to: /tmp/login-test.png');
  
  await page.waitForTimeout(2000);
  await browser.close();
})();
