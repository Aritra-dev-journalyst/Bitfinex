
import { BitfinexService } from './src/services/bitfinex.service';
import { CONFIG } from './src/config';

async function testPnL() {
    console.log('--- Testing PnL Summary (via Positions) ---');

    if (!CONFIG.BITFINEX_API_KEY || !CONFIG.BITFINEX_API_SECRET) { process.exit(1); }

    try {
        console.log(`Fetching Positions for PnL...`);
        // We simulate what the controller does: fetch positions and map them
        const positions = await BitfinexService.getPositions(CONFIG.BITFINEX_API_KEY, CONFIG.BITFINEX_API_SECRET);

        if (Array.isArray(positions)) {
            console.log(`Found ${positions.length} positions.`);

            const pnlSummary = positions.map((pos: any) => ({
                symbol: pos.symbol,
                amount: pos.amount,
                pnl: pos.pl,
                status: pos.status
            }));

            if (pnlSummary.length > 0) {
                console.log('Sample PnL Entry:', JSON.stringify(pnlSummary[0], null, 2));
                if (pnlSummary[0].symbol === undefined || pnlSummary[0].pnl === undefined) {
                    console.error('❌ Error: PnL fields are undefined! Mapping might be incorrect.');
                } else {
                    console.log('✅ Success: PnL fields are correctly mapped.');
                }
            } else {
                console.log('No active positions to verify PnL mapping.');
            }
        } else {
            console.log('Result:', JSON.stringify(positions));
        }

    } catch (error: any) {
        console.error('❌ Failed:', error.message);
        if (error.response?.data) console.error('API Error:', JSON.stringify(error.response.data));
    }
}

testPnL();
