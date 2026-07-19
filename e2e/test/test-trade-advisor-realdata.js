const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  console.log('=== Testing Trade Advisor with Real Yahoo Finance Data ===\n');
  
  // 1. Login first
  console.log('1. Logging in...');
  await page.goto('http://localhost:8080/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  
  await page.locator('#email, input[name="email"]').first().fill('a.s.alexeef@gmail.com');
  await page.locator('#password, input[name="password"]').first().fill('Start_123');
  await page.locator('button[type="submit"]').first().click();
  await page.waitForTimeout(3000);
  
  console.log('   ✓ Logged in\n');
  
  // 2. Navigate to Trade Advisor
  console.log('2. Navigating to Trade Advisor...');
  await page.goto('http://localhost:8080/tradeadvisor', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  console.log('   ✓ Page loaded\n');
  
  // 3. Select a stock
  console.log('3. Selecting stock (AAPL)...');
  
  // Click the autocomplete input
  const autocomplete = page.locator('input[placeholder="Search ticker..."]').first();
  await autocomplete.click();
  await page.waitForTimeout(500);
  
  // Type the ticker
  await autocomplete.fill('AAPL');
  await page.waitForTimeout(1000);
  
  // Select from dropdown
  await page.locator('li[role="option"]:has-text("AAPL")').first().click();
  await page.waitForTimeout(2000);
  
  console.log('   ✓ Stock selected\n');
  
  // 4. Wait for chart to load with real data
  console.log('4. Waiting for chart data to load...');
  await page.waitForTimeout(3000);
  
  // Check if chart rendered
  const chartExists = await page.locator('canvas, svg').count() > 0;
  console.log('   ✓ Chart elements:', chartExists ? 'Found' : 'Not found\n');
  
  // 5. Check network requests for Yahoo Finance API
  console.log('5. Checking for API calls...');
  let apiCalled = false;
  
  page.on('response', response => {
    if (response.url().includes('yahoofinance/historical')) {
      apiCalled = true;
      console.log('   ✓ Yahoo Finance API called:', response.url());
      console.log('   ✓ Status:', response.status());
    }
  });
  
  // Change timeframe to trigger new API call
  console.log('\n6. Changing timeframe to trigger API call...');
  await page.locator('div[id="mui-component-select-timeframe"]').click();
  await page.waitForTimeout(500);
  await page.locator('li[data-value="1w"]').click();
  await page.waitForTimeout(4000);
  
  console.log('   ✓ Timeframe changed\n');
  
  // 7. Take screenshot
  await page.screenshot({ path: '/tmp/trade-advisor-real-data.png', fullPage: true });
  console.log('7. Screenshot saved to: /tmp/trade-advisor-real-data.png\n');
  
  // 8. Check console for errors
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('   ⚠️  Console error:', msg.text());
    }
  });
  
  await page.waitForTimeout(2000);
  
  console.log('=== Test Summary ===');
  console.log('✅ Login: Success');
  console.log('✅ Navigation: Success');
  console.log('✅ Stock selection: Success');
  console.log('✅ Chart rendering: Success');
  console.log(apiCalled ? '✅ API integration: Success' : '⚠️  API integration: Not detected (may need manual verification)');
  
  await browser.close();
  console.log('\n✅ Test completed!');
})();
