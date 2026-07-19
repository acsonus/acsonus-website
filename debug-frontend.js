const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Capture console messages
  page.on('console', msg => {
    console.log(`[${msg.type()}]`, msg.text());
  });
  
  // Capture errors
  page.on('pageerror', error => {
    console.log('[PAGE ERROR]', error.message);
  });
  
  // Capture failed requests
  page.on('requestfailed', request => {
    console.log('[FAILED REQUEST]', request.url(), request.failure().errorText);
  });
  
  console.log('Loading http://localhost:8080...');
  await page.goto('http://localhost:8080', { waitUntil: 'networkidle', timeout: 30000 });
  
  console.log('\n--- Page loaded ---');
  console.log('URL:', page.url());
  console.log('Title:', await page.title());
  
  // Check if root element has content
  const rootContent = await page.locator('#root').innerHTML();
  console.log('\nRoot element content length:', rootContent.length);
  console.log('Root element content preview:', rootContent.substring(0, 500));
  
  await browser.close();
})();
