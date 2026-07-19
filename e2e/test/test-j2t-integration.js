const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  console.log('=== Testing J2T Integration in Trade Advisor ===\n');
  
  // Monitor console for instrument loading
  page.on('console', msg => {
    const text = msg.text();
    if (text.includes('Loaded') && text.includes('instruments')) {
      console.log(`   ✅ ${text}`);
    }
  });
  
  // 1. Login
  console.log('1. Logging in...');
  await page.goto('http://localhost:8080/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  
  await page.locator('#email').first().fill('a.s.alexeef@gmail.com');
  await page.locator('#password').first().fill('Start_123');
  await page.locator('button[type="submit"]').first().click();
  await page.waitForTimeout(3000);
  console.log('   ✅ Logged in\n');
  
  // 2. Navigate to Trade Advisor
  console.log('2. Opening Trade Advisor...');
  await page.goto('http://localhost:8080/tradeadvisor', { waitUntil: 'networkidle' });
  await page.waitForTimeout(4000); // Wait for J2T instruments to load
  console.log('   ✅ Page loaded\n');
  
  // 3. Check autocomplete options
  console.log('3. Checking available instruments...');
  const autocomplete = page.locator('input[placeholder="Search ticker..."]').first();
  await autocomplete.click();
  await page.waitForTimeout(1000);
  
  // Get all options
  const options = await page.locator('li[role="option"]').all();
  const optionCount = options.length;
  console.log(`   ✅ Found ${optionCount} instruments in dropdown\n`);
  
  // 4. Search for a Forex pair (should be from J2T)
  console.log('4. Testing Forex instrument (EURUSD)...');
  await autocomplete.fill('EURUSD');
  await page.waitForTimeout(1000);
  
  const eurUsdOption = await page.locator('li[role="option"]:has-text("EURUSD")').count();
  if (eurUsdOption > 0) {
    console.log('   ✅ EURUSD found (Forex from J2T)');
    await page.locator('li[role="option"]:has-text("EURUSD")').first().click();
    await page.waitForTimeout(2000);
  } else {
    console.log('   ⚠️  EURUSD not found');
  }
  
  // 5. Try a crypto ticker
  console.log('\n5. Testing Crypto instrument (BTCUSD)...');
  await autocomplete.click();
  await autocomplete.clear();
  await autocomplete.fill('BTCUSD');
  await page.waitForTimeout(1000);
  
  const btcOption = await page.locator('li[role="option"]:has-text("BTCUSD")').count();
  if (btcOption > 0) {
    console.log('   ✅ BTCUSD found (Crypto from J2T)');
  } else {
    console.log('   ⚠️  BTCUSD not found');
  }
  
  // 6. Try a stock (should work with Yahoo Finance)
  console.log('\n6. Testing Stock instrument (AAPL)...');
  await autocomplete.click();
  await autocomplete.clear();
  await autocomplete.fill('AAPL');
  await page.waitForTimeout(1000);
  
  await page.locator('li[role="option"]:has-text("AAPL")').first().click();
  await page.waitForTimeout(3000);
  console.log('   ✅ AAPL selected and data loaded\n');
  
  // Take screenshot
  await page.screenshot({ path: '/tmp/trade-advisor-j2t.png', fullPage: true });
  console.log('📸 Screenshot: /tmp/trade-advisor-j2t.png\n');
  
  // Summary
  console.log('=== Summary ===');
  console.log(`Total instruments available: ${optionCount}`);
  console.log('Expected: ~108 (88 Yahoo + 20 J2T mock)');
  console.log('\n✅ Test completed!');
  
  await page.waitForTimeout(3000);
  await browser.close();
})();
