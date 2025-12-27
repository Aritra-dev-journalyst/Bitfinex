import axios, { AxiosError } from 'axios';
import { CONFIG } from '../config';
import { signRequest } from '../utils/signature';

export interface BitfinexOrder {
    id: number;
    gid: number | null;
    cid: number;
    symbol: string;
    createdTimestamp: number;
    updatedTimestamp: number;
    amount: number;
    amountOrig: number;
    type: string;
    typePrev: string | null;
    mTifTimestamp: number | null;
    flags: number | null;
    status: string;
    price: number;
    priceAvg: number;
    priceTrailling: number | null;
    priceAuxLimit: number | null;
    notify: number | null;
    hidden: number | null;
    placedId: number | null;
}

const mapOrder = (data: any[]): BitfinexOrder => ({
    id: data[0],
    gid: data[1],
    cid: data[2],
    symbol: data[3],
    createdTimestamp: data[4], // MTS_CREATE
    updatedTimestamp: data[5], // MTS_UPDATE
    amount: data[6],
    amountOrig: data[7],
    type: data[8],
    typePrev: data[9],
    mTifTimestamp: data[10],
    flags: data[12],
    status: data[13],
    price: data[16],
    priceAvg: data[17],
    priceTrailling: data[18],
    priceAuxLimit: data[19],
    notify: data[23],
    hidden: data[24],
    placedId: data[25]
});

export interface BitfinexTrade {
    id: number;
    symbol: string;
    createdTimestamp: number;
    orderId: number;
    execAmount: number;
    execPrice: number;
    orderType: string;
    orderPrice: number;
    maker: number;
    fee: number;
    feeCurrency: string;
}

const mapTrade = (data: any[]): BitfinexTrade => ({
    id: data[0],
    symbol: data[1],
    createdTimestamp: data[2],
    orderId: data[3],
    execAmount: data[4],
    execPrice: data[5],
    orderType: data[6],
    orderPrice: data[7],
    maker: data[8],
    fee: data[9],
    feeCurrency: data[10]
});

export interface BitfinexPosition {
    symbol: string;
    status: string;
    amount: number;
    basePrice: number;
    marginFunding: number;
    marginFundingType: number;
    pl: number;
    plPerc: number;
    liquidationPrice: number;
    leverage: number;
    id: number;
    createdTimestamp: number;
    updatedTimestamp: number;
    collateral: number;
    collateralMin: number;
    meta: any;
}

const mapPosition = (data: any[]): BitfinexPosition => ({
    symbol: data[0],
    status: data[1],
    amount: data[2],
    basePrice: data[3],
    marginFunding: data[4],
    marginFundingType: data[5],
    pl: data[6],
    plPerc: data[7],
    liquidationPrice: data[8],
    leverage: data[9],
    // data[10] placeholder
    id: data[11],
    createdTimestamp: data[12],
    updatedTimestamp: data[13],
    // data[14] placeholder
    // data[15] type
    // data[16] placeholder
    collateral: data[17],
    collateralMin: data[18],
    meta: data[19]
});

export interface BitfinexLedger {
    id: number;
    currency: string;
    currencyPlaceholder: any; // null
    timestamp: number;
    amount: number;
    balance: number;
    description: string;
}

const mapLedger = (data: any[]): BitfinexLedger => ({
    id: data[0],
    currency: data[1],
    currencyPlaceholder: data[2],
    timestamp: data[3],
    amount: data[5],
    balance: data[6],
    description: data[8]
});

export class BitfinexService {
    private static readonly BASE_URL = CONFIG.BITFINEX_BASE_URL;

    /**
     * Generic authenticated request to Bitfinex
     */
    private static async makeAuthRequest(
        apiKey: string,
        apiSecret: string,
        endpoint: string, // e.g., 'v2/auth/r/wallets'
        body: any = {}
    ) {
        const nonce = Date.now().toString();
        const bodyString = JSON.stringify(body);
        const signature = signRequest(apiSecret, endpoint, bodyString, nonce);

        const url = `${this.BASE_URL}/${endpoint}`;

        const headers = {
            'bfx-nonce': nonce,
            'bfx-apikey': apiKey,
            'bfx-signature': signature,
            'Content-Type': 'application/json',
        };


        try {
            const response = await axios.post(url, bodyString, { headers });
            return response.data;
        } catch (error: any) {
            if (axios.isAxiosError(error)) {
                const data = error.response?.data;
                console.error('Bitfinex API Error Data:', JSON.stringify(data));

                let errorMessage = 'Failed to fetch data from Bitfinex';
                if (Array.isArray(data) && data[0] === 'error') {
                    errorMessage = data[2];
                } else if (data?.message) {
                    errorMessage = data.message;
                } else if (error.message) {
                    errorMessage = error.message;
                }

                throw new Error(errorMessage);
            }
            throw error;
        }
    }

    static async getWallets(apiKey: string, apiSecret: string) {
        return this.makeAuthRequest(apiKey, apiSecret, 'v2/auth/r/wallets');
    }

    static async getTrades(apiKey: string, apiSecret: string, symbol: string = '', limit: number = 25) {
        const body = { limit };
        const endpoint = symbol ? `v2/auth/r/trades/${symbol}/hist` : 'v2/auth/r/trades/hist';
        const data = await this.makeAuthRequest(apiKey, apiSecret, endpoint, body);
        return Array.isArray(data) ? data.map(mapTrade) : data;
    }

    static async getPositions(apiKey: string, apiSecret: string) {
        const data = await this.makeAuthRequest(apiKey, apiSecret, 'v2/auth/r/positions');
        return Array.isArray(data) ? data.map(mapPosition) : data;
    }

    static async getPositionHistory(apiKey: string, apiSecret: string, limit: number = 25) {
        const body = { limit };
        const data = await this.makeAuthRequest(apiKey, apiSecret, 'v2/auth/r/positions/hist', body);
        return Array.isArray(data) ? data.map(mapPosition) : data;
    }

    static async getOrders(apiKey: string, apiSecret: string) {
        const data = await this.makeAuthRequest(apiKey, apiSecret, 'v2/auth/r/orders');
        return Array.isArray(data) ? data.map(mapOrder) : data;
    }

    static async getOrderHistory(apiKey: string, apiSecret: string, symbol: string = '', limit: number = 25) {
        const body = { limit };
        const endpoint = symbol ? `v2/auth/r/orders/${symbol}/hist` : 'v2/auth/r/orders/hist';
        const data = await this.makeAuthRequest(apiKey, apiSecret, endpoint, body);
        return Array.isArray(data) ? data.map(mapOrder) : data;
    }

    static async getLedgers(apiKey: string, apiSecret: string, currency: string = '') {
        const endpoint = currency ? `v2/auth/r/ledgers/${currency}/hist` : 'v2/auth/r/ledgers/hist';
        const data = await this.makeAuthRequest(apiKey, apiSecret, endpoint);
        return Array.isArray(data) ? data.map(mapLedger) : data;
    }
}

