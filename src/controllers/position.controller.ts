import { Request, Response } from 'express';
import { BitfinexService } from '../services/bitfinex.service';
import { getCredentials } from '../utils/auth';

export const getPositions = async (req: Request, res: Response) => {
    try {
        const { apiKey, apiSecret } = getCredentials(req);

        // Fetch both Active and Historical positions
        const [activePositions, historicalPositions] = await Promise.all([
            BitfinexService.getPositions(apiKey, apiSecret),
            BitfinexService.getPositionHistory(apiKey, apiSecret)
        ]);

        const activeParams = Array.isArray(activePositions) ? activePositions : [];
        const historyParams = Array.isArray(historicalPositions) ? historicalPositions : [];

        // Merge them
        const data = [...activeParams, ...historyParams];

        res.json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
