import { Request, Response } from 'express';
import { BitfinexService } from '../services/bitfinex.service';

import { getCredentials } from '../utils/auth';

export const getWallets = async (req: Request, res: Response) => {
    try {
        const { apiKey, apiSecret } = getCredentials(req);
        const data = await BitfinexService.getWallets(apiKey, apiSecret);
        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
