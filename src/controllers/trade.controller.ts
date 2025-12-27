import { Request, Response } from 'express';
import { BitfinexService } from '../services/bitfinex.service';

import { getCredentials } from '../utils/auth';

export const getTrades = async (req: Request, res: Response) => {
    try {
        const { apiKey, apiSecret } = getCredentials(req);
        const symbol = (req.query.symbol as string) || ''; // Default to empty (all trades)
        const limit = Number(req.query.limit) || 25;

        const data = await BitfinexService.getTrades(apiKey, apiSecret, symbol, limit);
        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
