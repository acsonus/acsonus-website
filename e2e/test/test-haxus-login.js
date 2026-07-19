const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  console.log('=== Testing Login for New User ===');
  console.log('Email: haxus666@gmail.com');
  console.log('Password: Start_123\n');
  
  // Navigate to login page
  console.log('1. Navigating to login page...');
  await page.goto('http://localhost:8080/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  
  console.log('2. Page loaded:', page.url());
  
  // Find and fill email field
  console.log('3. Filling credentials...');
  const emailInput = page.locator('#email, input[name="email"]').first();
  await emailInput.waitFor({ state: 'visible', timeout: 10000 });
  await emailInput.fill('haxus666@gmail.com');
  
  const passwordInput = page.locator('#password, input[name="password"]').first();
  await passwordInput.waitFor({ state: 'visible', timeout: 10000 });
  await passwordInput.fill('Start_123');
  
  console.log('   ✓ Credentials entered');
  
  // Click submit button
  console.log('4. Clicking submit...');
  const submitButton = page.locator('button[type="submit"]').first();
  await submitButton.click();
  
  // Wait for response
  console.log('5. Waiting for response...');
  await page.waitForTimeout(3000);
  
  // Check URL after login attempt
  const finalUrl = page.url();
  console.log('\n=== Login Result ===');
  console.log('Final URL:', finalUrl);
  
  if (finalUrl.includes('/dashboard')) {
    console.log('✅ LOGIN SUCCESSFUL - Redirected to dashboard');
  } else if (finalUrl.includes('/login')) {
    console.log('❌ LOGIN FAILED - Still on login page');
  } else {
    console.log('⚠️  Redirected to:', finalUrl);
  }
  
  // Check localStorage
  const loggedIn = await page.evaluate(() => localStorage.getItem('loggedIn'));
  const userId = await page.evaluate(() => localStorage.getItem('userId'));
  
  console.log('\nSession Info:');
  console.log('  LocalStorage loggedIn:', loggedIn);
  console.log('  User ID:', userId);
  
  // Take screenshot
  await page.screenshot({ path: '/tmp/haxus-login-test.png', fullPage: true });
  console.log('\nScreenshot saved to: /tmp/haxus-login-test.png');
  
  await page.waitForTimeout(2000);
  await browser.close();
})();
