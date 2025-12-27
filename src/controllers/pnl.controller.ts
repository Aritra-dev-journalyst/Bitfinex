import { Request, Response } from 'express';
import { BitfinexService } from '../services/bitfinex.service';
import { getCredentials } from '../utils/auth';

export const getPnL = async (req: Request, res: Response) => {
    try {
        const { apiKey, apiSecret } = getCredentials(req);

        // For Bitfinex, PnL is usually derived from positions or trades.
        // However, the task requests a PnL endpoint.
        // We can return positions which contain PnL columns, or aggregate them.
        // For now, we will return the positions data as the PnL source context.
        const data = await BitfinexService.getPositions(apiKey, apiSecret);

        // Logic to extract or sum PnL could go here if needed.
        // Bitfinex Position array format: [ SYMBOL, STATUS, AMOUNT, BASE_PRICE, MARGIN_FUNDING, MARGIN_FUNDING_TYPE, PL, ... ]
        // Index 6 is PL.

        const pnlSummary = data.map((pos: any) => ({
            symbol: pos.symbol,
            amount: pos.amount,
            pnl: pos.pl,
            status: pos.status
        }));

        res.json(pnlSummary);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
