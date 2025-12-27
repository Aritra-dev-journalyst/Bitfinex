import dotenv from 'dotenv';

dotenv.config();

export const CONFIG = {
    PORT: process.env.PORT || 3000,
    BITFINEX_BASE_URL: process.env.BITFINEX_BASE_URL || 'https://api.bitfinex.com',
    BITFINEX_API_KEY: process.env.BITFINEX_API_KEY || '',
    BITFINEX_API_SECRET: process.env.BITFINEX_API_SECRET || '',
};
