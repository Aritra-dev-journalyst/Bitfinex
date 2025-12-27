
import { BitfinexService } from './src/services/bitfinex.service';
import { CONFIG } from './src/config';

async function testPositionsHistory() {
    console.log('--- Testing Active & Closed Positions ---');

    if (!CONFIG.BITFINEX_API_KEY || !CONFIG.BITFINEX_API_SECRET) { process.exit(1); }

    try {
        console.log(`Fetching Active...`);
        const active = await BitfinexService.getPositions(CONFIG.BITFINEX_API_KEY, CONFIG.BITFINEX_API_SECRET);
        console.log(`Active Count: ${Array.isArray(active) ? active.length : 'Error'}`);

        console.log(`Fetching History...`);
        const history = await BitfinexService.getPositionHistory(CONFIG.BITFINEX_API_KEY, CONFIG.BITFINEX_API_SECRET);
        console.log(`History Count: ${Array.isArray(history) ? history.length : 'Error'}`);

        if (Array.isArray(active) && Array.isArray(history)) {
            const combined = [...active, ...history];
            console.log(`✅ Success! Total Positions: ${combined.length}`);
            if (combined.length > 0) {
                const sample = combined[0];
                console.log(`Sample Position (${sample.status}):`, JSON.stringify(sample, null, 2));
            }
        }

    } catch (error: any) {
        console.error('❌ Failed:', error.message);
        if (error.response?.data) console.error('API Error:', JSON.stringify(error.response.data));
    }
}

testPositionsHistory();
