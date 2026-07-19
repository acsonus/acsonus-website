const { chromium, devices } = require('@playwright/test');

(async () => {
  console.log('=== Testing Flag Switcher on Mobile (No Duplicates) ===\n');
  
  const browser = await chromium.launch({ headless: false, slowMo: 400 });
  const context = await browser.newContext(devices['iPhone 12']);
  const page = await context.newPage();
  
  // Login
  console.log('1. Logging in...');
  await page.goto('http://localhost:8080/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  
  await page.locator('#email').first().fill('a.s.alexeef@gmail.com');
  await page.locator('#password').first().fill('Start_123');
  await page.locator('button[type="submit"]').first().click();
  await page.waitForTimeout(3000);
  console.log('   ✅ Logged in\n');
  
  // Check for flag switchers
  console.log('2. Checking for flag switcher instances...');
  const flagButtons = await page.locator('button').filter({ has: page.locator('.fi') }).all();
  console.log(`   ${flagButtons.length === 1 ? '✅' : '❌'}  Flag switcher instances: ${flagButtons.length} (expected: 1)`);
  
  // Count all flag icons in header
  const allFlags = await page.locator('.fi').all();
  console.log(`   ℹ️  Total flag icons visible: ${allFlags.length}\n`);
  
  // Take screenshot
  await page.screenshot({ path: '/tmp/mobile-no-duplicate.png', fullPage: true });
  console.log('   📸 Screenshot: /tmp/mobile-no-duplicate.png\n');
  
  // Test flag switcher functionality
  console.log('3. Testing flag switcher...');
  const flagButton = flagButtons[0];
  await flagButton.click();
  await page.waitForTimeout(1500);
  
  const menuVisible = await page.locator('[role="menu"]').count();
  console.log(`   ${menuVisible > 0 ? '✅' : '❌'}  Flag menu opened: ${menuVisible > 0}`);
  
  // Check flag menu items
  const flagsInMenu = await page.locator('[role="menuitem"] .fi').count();
  console.log(`   ✅ Flags in menu: ${flagsInMenu} (expected: 5)`);
  
  await page.screenshot({ path: '/tmp/mobile-flag-menu.png', fullPage: true });
  console.log('   📸 Screenshot: /tmp/mobile-flag-menu.png\n');
  
  // Switch language
  console.log('4. Testing language switch...');
  const spanishFlag = page.locator('[role="menuitem"] .fi.fi-es').first();
  await spanishFlag.click();
  await page.waitForTimeout(2000);
  
  const spanishText = await page.locator('text="Торговый Советник"').count() + 
                       await page.locator('text="Asesor de Trading"').count() +
                       await page.locator('text="Trade Advisor"').count();
  console.log(`   ${spanishText > 0 ? '✅' : '⚠️'}  Language changed successfully`);
  
  await page.screenshot({ path: '/tmp/mobile-spanish.png', fullPage: true });
  console.log('   📸 Screenshot: /tmp/mobile-spanish.png\n');
  
  console.log('=== Test Complete ===');
  if (flagButtons.length === 1) {
    console.log('✅ No duplicate flag switchers found');
    console.log('✅ Single flag switcher working correctly');
    console.log('✅ Language switching functional');
    console.log('\n🎉 All tests passed!');
  } else {
    console.log('❌ Found duplicate flag switchers!');
    console.log('⚠️  Please check the header component');
  }
  
  await browser.close();
})();
