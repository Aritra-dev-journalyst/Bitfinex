
import { BitfinexService } from './src/services/bitfinex.service';
import { CONFIG } from './src/config';

async function testAllLedgers() {
    console.log('--- Testing All Ledgers ---');

    if (!CONFIG.BITFINEX_API_KEY || !CONFIG.BITFINEX_API_SECRET) { process.exit(1); }

    try {
        console.log(`Fetching ALL Ledgers...`);
        const ledgers = await BitfinexService.getLedgers(CONFIG.BITFINEX_API_KEY, CONFIG.BITFINEX_API_SECRET, '');

        if (Array.isArray(ledgers)) {
            console.log(`✅ Success! Found ${ledgers.length} ledger entries.`);
            if (ledgers.length > 0) {
                console.log('Sample Ledger Entry:', JSON.stringify(ledgers[0], null, 2));
            }
        } else {
            console.log('Result:', JSON.stringify(ledgers));
        }

    } catch (error: any) {
        console.error('❌ Failed:', error.message);
        if (error.response?.data) console.error('API Error:', JSON.stringify(error.response.data));
    }
}

testAllLedgers();
