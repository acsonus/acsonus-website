const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  console.log('=== Debugging Session Cookie Issue ===\n');
  
  // 1. Login
  console.log('1. Logging in...');
  await page.goto('http://localhost:8080/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  
  await page.locator('#email').first().fill('a.s.alexeef@gmail.com');
  await page.locator('#password').first().fill('Start_123');
  
  // Check cookies before login
  const cookiesBeforeLogin = await context.cookies();
  console.log('   Cookies before login:', cookiesBeforeLogin.length);
  
  await page.locator('button[type="submit"]').first().click();
  await page.waitForTimeout(3000);
  
  // Check cookies after login
  const cookiesAfterLogin = await context.cookies();
  console.log('   Cookies after login:', cookiesAfterLogin.length);
  
  const authCookie = cookiesAfterLogin.find(c => c.name.includes('auth') || c.name.includes('session'));
  if (authCookie) {
    console.log('   ✅ Auth cookie found:', authCookie.name);
    console.log('      Domain:', authCookie.domain);
    console.log('      Path:', authCookie.path);
    console.log('      HttpOnly:', authCookie.httpOnly);
    console.log('      Secure:', authCookie.secure);
  } else {
    console.log('   ❌ No auth cookie found!');
    console.log('   Available cookies:');
    cookiesAfterLogin.forEach(c => {
      console.log('      -', c.name, '(domain:', c.domain + ')');
    });
  }
  
  console.log('\n2. Checking localStorage...');
  const loggedIn = await page.evaluate(() => localStorage.getItem('loggedIn'));
  console.log('   localStorage.loggedIn:', loggedIn);
  
  // 3. Navigate to Trade Advisor
  console.log('\n3. Navigating to Trade Advisor...');
  await page.goto('http://localhost:8080/tradeadvisor', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  
  // Check cookies again
  const cookiesOnTradeAdvisor = await context.cookies();
  const authCookie2 = cookiesOnTradeAdvisor.find(c => c.name.includes('auth') || c.name.includes('session'));
  if (authCookie2) {
    console.log('   ✅ Auth cookie still present:', authCookie2.name);
  } else {
    console.log('   ❌ Auth cookie lost!');
  }
  
  // 4. Make a manual fetch call to test
  console.log('\n4. Testing manual fetch from browser console...');
  const fetchResult = await page.evaluate(async () => {
    try {
      const response = await fetch('http://localhost:3000/api/auth/yahoofinance/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ tickers: ['AAPL'] })
      });
      
      return {
        status: response.status,
        statusText: response.statusText,
        ok: response.ok,
        body: response.ok ? await response.text() : await response.text()
      };
    } catch (error) {
      return { error: error.message };
    }
  });
  
  console.log('   Fetch result:', fetchResult);
  
  if (fetchResult.status === 401) {
    console.log('\n   ❌ 401 Unauthorized - Session not valid');
    console.log('   Response:', fetchResult.body);
  } else if (fetchResult.status === 200) {
    console.log('\n   ✅ 200 OK - Session valid, got data!');
  }
  
  await page.waitForTimeout(3000);
  await browser.close();
  
  console.log('\n=== Diagnosis Complete ===');
})();
