
import { BitfinexService } from './src/services/bitfinex.service';
import { CONFIG } from './src/config';

async function debugOrderHistory() {
    console.log('--- Debugging Order History ---');

    if (!CONFIG.BITFINEX_API_KEY || !CONFIG.BITFINEX_API_SECRET) {
        console.error('Missing API Credentials');
        process.exit(1);
    }

    // Test generic history (no symbol)
    try {
        console.log('\nFetching ALL history (v2/auth/r/orders/hist)...');
        const history = await BitfinexService.makeAuthRequest(CONFIG.BITFINEX_API_KEY, CONFIG.BITFINEX_API_SECRET, 'v2/auth/r/orders/hist', { limit: 25 });
        if (Array.isArray(history)) {
            console.log(`✅ [ALL] Success! Count: ${history.length}`);
            if (history.length > 0) console.log('Sample:', JSON.stringify(history[0], null, 2));
        } else {
            console.log(`⚠️ [ALL] Unexpected result:`, JSON.stringify(history));
        }
    } catch (e: any) {
        console.log(`❌ [ALL] Failed: ${e.message}`);
        if (e.response?.data) console.error('API Error:', JSON.stringify(e.response.data));
    }

    const testSymbol = async (symbol: string) => {
        try {
            console.log(`\nFetching history for symbol: ${symbol}`);
            const history = await BitfinexService.getOrderHistory(CONFIG.BITFINEX_API_KEY, CONFIG.BITFINEX_API_SECRET, symbol, 10);

            if (Array.isArray(history) && history.length > 0) {
                console.log(`✅ FOUND ${history.length} orders for ${symbol}!`);
                console.log('Sample:', JSON.stringify(history[0], null, 2));
            } else {
                console.log(`⚠️ No orders found for ${symbol} (Result: ${JSON.stringify(history)})`);
            }
        } catch (error: any) {
            console.error(`❌ Error fetching ${symbol}:`, error.message);
            if (error.response?.data) {
                console.error('API Error:', JSON.stringify(error.response.data));
            }
        }
    };

    // Try common variations for Testnet vs Mainnet
    await testSymbol('tBTCUSD');           // Mainnet format
    await testSymbol('tTESTBTC:TESTUSD');  // Explicit Testnet format
    await testSymbol('tTESTBTCTESTUSD');   // Alternate Testnet format
}

debugOrderHistory();
