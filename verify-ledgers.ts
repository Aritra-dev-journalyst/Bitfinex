
import { BitfinexService } from './src/services/bitfinex.service';
import { CONFIG } from './src/config';

async function testLedgers() {
    console.log('--- Testing Ledger Mapping ---');

    if (!CONFIG.BITFINEX_API_KEY || !CONFIG.BITFINEX_API_SECRET) { process.exit(1); }

    try {
        // Test with TESTBTC (likely currency in test wallet) or BTC
        const currency = 'TESTBTC'; // Adjust if needed
        console.log(`Fetching Ledgers for ${currency}...`);

        // Try TESTBTC first
        let ledgers = await BitfinexService.getLedgers(CONFIG.BITFINEX_API_KEY, CONFIG.BITFINEX_API_SECRET, currency);

        if (Array.isArray(ledgers) && ledgers.length === 0) {
            console.log('No TESTBTC ledgers, trying TESTUSD...');
            ledgers = await BitfinexService.getLedgers(CONFIG.BITFINEX_API_KEY, CONFIG.BITFINEX_API_SECRET, 'TESTUSD');
        }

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

testLedgers();
