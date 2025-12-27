import { Request, Response } from 'express';
import { BitfinexService } from '../services/bitfinex.service';
import { getCredentials } from '../utils/auth';

export const getOrders = async (req: Request, res: Response) => {
    try {
        const { apiKey, apiSecret } = getCredentials(req);
        const data = await BitfinexService.getOrders(apiKey, apiSecret);
        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getOrderHistory = async (req: Request, res: Response) => {
    try {
        const { apiKey, apiSecret } = getCredentials(req);
        const { symbol, limit } = req.query;

        const symbolStr = typeof symbol === 'string' ? symbol : ''; // Default to empty (all symbols)
        const limitNum = typeof limit === 'string' ? parseInt(limit, 10) : 25;

        const data = await BitfinexService.getOrderHistory(apiKey, apiSecret, symbolStr, limitNum);
        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
