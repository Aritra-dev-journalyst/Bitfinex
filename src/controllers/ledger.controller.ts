import { Request, Response } from 'express';
import { BitfinexService } from '../services/bitfinex.service';
import { getCredentials } from '../utils/auth';

export const getLedgers = async (req: Request, res: Response) => {
    try {
        const { apiKey, apiSecret } = getCredentials(req);
        // Bitfinex usually requires currency for ledgers (e.g. /ledgers/BTC/hist)
        const currency = (req.query.currency as string) || '';
        const data = await BitfinexService.getLedgers(apiKey, apiSecret, currency);
        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
