import crypto from 'crypto';

/**
 * Signs a payload using HMAC-SHA384
 * @param apiSecret Bitfinex API Secret
 * @param apiPath API Path (e.g., 'v2/auth/r/wallets')
 * @param body JSON body string
 * @param nonce Nonce string
 */
export const signRequest = (
    apiSecret: string,
    apiPath: string,
    body: string,
    nonce: string
): string => {
    const signaturePayload = `/api/${apiPath}${nonce}${body}`;

    const signature = crypto
        .createHmac('sha384', apiSecret)
        .update(signaturePayload)
        .digest('hex');

    return signature;
};
