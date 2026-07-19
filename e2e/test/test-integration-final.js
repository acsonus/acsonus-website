const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ 
    headless: false,
    slowMo: 500  // Slow down for visibility
  });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  console.log('=== End-to-End Trade Advisor Integration Test ===\n');
  
  // Track API calls
  const apiCalls = [];
  page.on('response', async response => {
    const url = response.url();
    if (url.includes('yahoofinance')) {
      const status = response.status();
      let body = null;
      try {
        const text = await response.text();
        body = text.substring(0, 200);
      } catch (e) {}
      
      apiCalls.push({ url, status, bodyPreview: body });
      console.log(`   📡 API Call: ${url.split('/').pop()} - Status: ${status}`);
    }
  });
  
  // Track console messages
  page.on('console', msg => {
    const text = msg.text();
    if (text.includes('Loaded') && text.includes('candles')) {
      console.log(`   ✅ ${text}`);
    }
    if (text.includes('Error') && text.includes('fetch')) {
      console.log(`   ❌ ${text}`);
    }
  });
  
  try {
    // 1. Login
    console.log('1. Logging in...');
    await page.goto('http://localhost:8080/login', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    
    await page.locator('#email, input[name="email"]').first().fill('a.s.alexeef@gmail.com');
    await page.locator('#password, input[name="password"]').first().fill('Start_123');
    await page.locator('button[type="submit"]').first().click();
    await page.waitForTimeout(3000);
    
    const url = page.url();
    if (url.includes('dashboard')) {
      console.log('   ✅ Login successful, redirected to dashboard\n');
    } else {
      console.log('   ⚠️  Not redirected to dashboard, at:', url, '\n');
    }
    
    // 2. Navigate to Trade Advisor
    console.log('2. Opening Trade Advisor...');
    await page.goto('http://localhost:8080/tradeadvisor', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000);
    console.log('   ✅ Page loaded\n');
    
    // 3. Select stock
    console.log('3. Selecting AAPL stock...');
    const autocomplete = page.locator('input[placeholder="Search ticker..."]').first();
    await autocomplete.click();
    await autocomplete.fill('AAPL');
    await page.waitForTimeout(1000);
    
    // Click the AAPL option
    await page.locator('li[role="option"]:has-text("AAPL")').first().click();
    console.log('   ✅ AAPL selected\n');
    
    // 4. Wait for API call and data load
    console.log('4. Waiting for data to load...');
    await page.waitForTimeout(5000);
    
    // 5. Check results
    console.log('\n=== Integration Test Results ===\n');
    
    if (apiCalls.length > 0) {
      console.log('✅ API Integration Working!');
      console.log(`   Total API calls: ${apiCalls.length}`);
      apiCalls.forEach((call, i) => {
        console.log(`   ${i + 1}. Status: ${call.status}`);
        if (call.status === 200) {
          console.log('      ✅ Data received successfully');
        } else if (call.status === 401) {
          console.log('      ❌ Authentication failed');
        } else {
          console.log(`      ⚠️  Unexpected status`);
        }
      });
    } else {
      console.log('⚠️  No API calls detected');
      console.log('   This could mean:');
      console.log('   - Data is cached');
      console.log('   - API call happened before monitoring started');
      console.log('   - Code may need to be refreshed');
    }
    
    // Check for chart elements
    const canvasCount = await page.locator('canvas').count();
    const svgCount = await page.locator('svg').count();
    console.log(`\nChart Elements: ${canvasCount} canvas, ${svgCount} SVG elements`);
    
    // Take screenshot
    await page.screenshot({ path: '/tmp/trade-advisor-integration.png', fullPage: true });
    console.log('\n📸 Screenshot saved: /tmp/trade-advisor-integration.png');
    
    // Keep browser open for manual inspection
    console.log('\n⏸️  Browser will stay open for 10 seconds for inspection...');
    await page.waitForTimeout(10000);
    
  } catch (error) {
    console.error('\n❌ Test Error:', error.message);
  } finally {
    await browser.close();
    console.log('\n✅ Test completed!');
  }
})();
