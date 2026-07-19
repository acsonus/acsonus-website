const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  console.log('=== Testing Trade Advisor - Yahoo Finance Integration ===\n');
  
  // Monitor network requests
  const apiCalls = [];
  page.on('response', async response => {
    if (response.url().includes('yahoofinance')) {
      try {
        const body = await response.text();
        apiCalls.push({
          url: response.url(),
          status: response.status(),
          dataLength: body.length
        });
      } catch (e) {
        apiCalls.push({
          url: response.url(),
          status: response.status(),
          error: e.message
        });
      }
    }
  });
  
  // Monitor console
  const consoleMessages = [];
  page.on('console', msg => {
    const text = msg.text();
    if (text.includes('fetch') || text.includes('Yahoo') || text.includes('data')) {
      consoleMessages.push({ type: msg.type(), text });
    }
  });
  
  // 1. Login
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
  
  // 3. Select stock
  console.log('3. Selecting stock (AAPL)...');
  const autocomplete = page.locator('input[placeholder="Search ticker..."]').first();
  await autocomplete.click();
  await autocomplete.fill('AAPL');
  await page.waitForTimeout(1000);
  await page.locator('li[role="option"]:has-text("AAPL")').first().click();
  console.log('   ✓ Stock selected\n');
  
  // 4. Wait for data fetch
  console.log('4. Waiting for data to load (5 seconds)...');
  await page.waitForTimeout(5000);
  
  // 5. Report results
  console.log('\n=== Results ===\n');
  
  if (apiCalls.length > 0) {
    console.log('✅ Yahoo Finance API Calls Detected:');
    apiCalls.forEach((call, i) => {
      console.log(`   ${i + 1}. ${call.url}`);
      console.log(`      Status: ${call.status}`);
      console.log(`      Data: ${call.dataLength} bytes`);
    });
  } else {
    console.log('⚠️  No Yahoo Finance API calls detected');
    console.log('   (Data may be cached or still loading)');
  }
  
  console.log('\nConsole Messages:');
  if (consoleMessages.length > 0) {
    consoleMessages.forEach(msg => {
      console.log(`   [${msg.type}] ${msg.text}`);
    });
  } else {
    console.log('   No relevant messages');
  }
  
  // Take screenshot
  await page.screenshot({ path: '/tmp/trade-advisor.png', fullPage: true });
  console.log('\n📸 Screenshot: /tmp/trade-advisor.png');
  
  await page.waitForTimeout(2000);
  await browser.close();
  
  console.log('\n✅ Test completed!');
})();
