// Test Yahoo Finance integration through BFF
const axios = require('axios');

async function test() {
    console.log('=== Testing Yahoo Finance Integration ===\n');
    
    // 1. Login first
    console.log('1. Logging in...');
    const loginRes = await axios.post('http://localhost:3000/api/auth/login', {
        email: 'a.s.alexeef@gmail.com',
        password: 'Start_123'
    }, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
    });
    
    const cookies = loginRes.headers['set-cookie'];
    console.log('   ✓ Login successful\n');
    
    // 2. Test quote endpoint
    console.log('2. Testing quote endpoint...');
    const quoteRes = await axios.post('http://localhost:3000/api/auth/yahoofinance/quote', {
        tickers: ['AAPL', 'GOOGL', 'MSFT']
    }, {
        headers: { 
            'Content-Type': 'application/json',
            'Cookie': cookies.join('; '),
            'Origin': 'http://localhost:8080',
            'Host': 'localhost:3000'
        }
    });
    
    const quotes = typeof quoteRes.data === 'string' ? JSON.parse(quoteRes.data) : quoteRes.data;
    console.log('   ✓ Got quotes for', quotes.length, 'stocks:');
    quotes.forEach(q => {
        console.log(`     ${q.symbol}: $${q.regularMarketPrice} (${q.regularMarketChange >= 0 ? '+' : ''}${q.regularMarketChange})`);
    });
    console.log();
    
    // 3. Test historical endpoint
    console.log('3. Testing historical data endpoint...');
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    
    const histRes = await axios.post('http://localhost:3000/api/auth/yahoofinance/historical', {
        ticker: 'AAPL',
        from: thirtyDaysAgo.toISOString().split('T')[0],
        to: now.toISOString().split('T')[0],
        interval: '1d'
    }, {
        headers: { 
            'Content-Type': 'application/json',
            'Cookie': cookies.join('; '),
            'Origin': 'http://localhost:8080',
            'Host': 'localhost:3000'
        }
    });
    
    const candles = histRes.data.quotes.length;
    console.log(`   ✓ Got ${candles} daily candles for AAPL`);
    console.log(`     First: ${histRes.data.quotes[0].date} - Close: $${histRes.data.quotes[0].close}`);
    console.log(`     Last:  ${histRes.data.quotes[candles-1].date} - Close: $${histRes.data.quotes[candles-1].close}`);
    console.log();
    
    console.log('✅ All tests passed!');
}

test().catch(err => {
    console.error('❌ Error:', err.response?.data || err.message);
    process.exit(1);
});
