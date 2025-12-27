import axios from 'axios';
import crypto from 'crypto';

const API_KEY = 'bfb57c3b4d7bb0ddedc6fba5acfecc822ab4390e995';
const API_SECRET = '088e957ee68471839accef7629865aeffecba5d580c';
const BASE_URL = 'https://api.bitfinex.com';

async function test() {
    const endpoint = 'v2/auth/r/wallets';
    const nonce = (Date.now() * 1000).toString(); // Using microseconds nonce as common practice
    const body = {}; // Try empty object
    const bodyString = JSON.stringify(body);

    const signaturePayload = `/api/${endpoint}${nonce}${bodyString}`;
    const signature = crypto
        .createHmac('sha384', API_SECRET)
        .update(signaturePayload)
        .digest('hex');

    console.log('--- Request Info ---');
    console.log('URL:', `${BASE_URL}/${endpoint}`);
    console.log('Payload:', signaturePayload);
    console.log('Signature:', signature);
    console.log('--- ---');

    try {
        const response = await axios.post(`${BASE_URL}/${endpoint}`, body, {
            headers: {
                'bfx-nonce': nonce,
                'bfx-apikey': API_KEY,
                'bfx-signature': signature,
                'Content-Type': 'application/json',
            },
            timeout: 10000,
        });
        console.log('Success:', JSON.stringify(response.data, null, 2));
    } catch (error: any) {
        if (error.response) {
            console.log('Status:', error.response.status);
            console.log('Error Data:', JSON.stringify(error.response.data));
        } else {
            console.log('Error Message:', error.message);
            if (error.code) console.log('Error Code:', error.code);
        }
    }
}

test();
