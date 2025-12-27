
import { BitfinexService } from './src/services/bitfinex.service';
import { CONFIG } from './src/config';

async function testAllHistory() {
    console.log('--- Testing Order History (All Symbols) ---');

    if (!CONFIG.BITFINEX_API_KEY || !CONFIG.BITFINEX_API_SECRET) { process.exit(1); }

    try {
        console.log('Fetching ALL order history...');
        // Pass empty string for symbol to fetch all
        const history = await BitfinexService.getOrderHistory(CONFIG.BITFINEX_API_KEY, CONFIG.BITFINEX_API_SECRET, '', 25);

        if (Array.isArray(history)) {
            console.log(`✅ Success! Found ${history.length} orders.`);
            if (history.length > 0) {
                console.log('Sample Order:', JSON.stringify(history[0], null, 2));
            }
        } else {
            console.log('Result:', JSON.stringify(history));
        }

    } catch (error: any) {
        console.error('❌ Failed:', error.message);
        if (error.response?.data) console.error('API Error:', JSON.stringify(error.response.data));
    }
}

testAllHistory();
