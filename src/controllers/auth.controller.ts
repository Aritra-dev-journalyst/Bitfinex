import { Request, Response } from 'express';
import { BitfinexService } from '../services/bitfinex.service';

export const authenticate = async (req: Request, res: Response) => {
    try {
        const { apiKey, apiSecret } = req.body;
        if (!apiKey || !apiSecret) {
            return res.status(400).json({ error: 'apiKey and apiSecret are required' });
        }

        // Validate by fetching wallets (least intrusive authenticated call)
        await BitfinexService.getWallets(apiKey, apiSecret);

        res.json({
            status: 'authenticated',
            message: 'Credentials are valid'
        });
    } catch (error: any) {
        res.status(401).json({ error: 'Invalid credentials', details: error.message });
    }
};
