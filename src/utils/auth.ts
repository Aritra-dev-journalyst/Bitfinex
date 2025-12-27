import { Request } from 'express';
import { CONFIG } from '../config';

export const getCredentials = (req: Request) => {
    const apiKey = (req.headers['x-api-key'] as string) || CONFIG.BITFINEX_API_KEY;
    const apiSecret = (req.headers['x-api-secret'] as string) || CONFIG.BITFINEX_API_SECRET;

    if (!apiKey || !apiSecret) {
        throw new Error('Missing API credentials. Provide headers (x-api-key, x-api-secret) or set .env variables.');
    }
    return { apiKey, apiSecret };
};
