
import { BitfinexService } from './src/services/bitfinex.service';
import { CONFIG } from './src/config';

async function testOrderHistory() {
    console.log('--- Testing Order History ---');

    if (!CONFIG.BITFINEX_API_KEY || !CONFIG.BITFINEX_API_SECRET) {
        console.error('Missing API Credentials');
        process.exit(1);
    }

    try {
        console.log('Fetching Order History for tBTCUSD...');
        const history = await BitfinexService.getOrderHistory(CONFIG.BITFINEX_API_KEY, CONFIG.BITFINEX_API_SECRET, 'tBTCUSD', 5);

        console.log(`✅ Success! Retrieved ${Array.isArray(history) ? history.length : 'N/A'} orders.`);
        if (Array.isArray(history) && history.length > 0) {
            console.log('Sample Order:', JSON.stringify(history[0], null, 2));
        } else {
            console.log('Result:', JSON.stringify(history));
        }

    } catch (error: any) {
        console.error('❌ Failed to fetch order history');
        console.error(error.message);
        if (error.response?.data) {
            console.error('API Error:', JSON.stringify(error.response.data));
        }
    }
}

testOrderHistory();
