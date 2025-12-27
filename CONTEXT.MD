# 📓 Journalyst Backend – Bitfinex API (No Database)

Stateless backend service that fetches **trading, wallet, position, and PnL data** directly from **:contentReference[oaicite:0]{index=0} using API Key & API Secret**.

🚫 No database  
🚫 No data persistence  
✅ Multi-user (API-key based)  

---

## 🎯 Purpose

This backend acts as a **secure proxy** between clients and Bitfinex APIs:

- Signs authenticated requests (HMAC-SHA384)
- Normalizes Bitfinex responses
- Supports multiple users simultaneously
- Never stores user data permanently

---

## 🧱 Backend Architecture

Client
↓ (API Key + Secret)
Backend (Stateless)
↓ (Signed Requests)
Bitfinex REST API

yaml
Copy code

Each request is **user-isolated** via credentials sent per request or via short-lived session token.

---

## 🔐 Authentication Model

### Credentials Used
- `BITFINEX_API_KEY`
- `BITFINEX_API_SECRET`

### Key Handling Rules
- Used **only in memory**
- Never written to disk
- Never logged
- Optionally exchanged for a short-lived JWT

---

## 🔑 Bitfinex API Signing

- Algorithm: `HMAC-SHA384`
- Nonce: current timestamp (ms)
- Payload: Base64 encoded JSON

---

## 📡 Supported Bitfinex Endpoints

| Feature | Bitfinex Endpoint |
|------|------------------|
| Wallets | `/v2/auth/r/wallets` |
| Trades | `/v2/auth/r/trades/{symbol}` |
| Orders | `/v2/auth/r/orders` |
| Positions | `/v2/auth/r/positions` |
| Ledgers | `/v2/auth/r/ledgers/{currency}` |

---

## 🛠 Exposed Backend APIs

### Authenticate User (Optional Session)
```http
POST /api/auth/bitfinex
json
Copy code
{
  "apiKey": "API_KEY",
  "apiSecret": "API_SECRET"
}
Fetch Wallet Balances
http
Copy code
GET /api/bitfinex/wallets
Fetch Trades
http
Copy code
GET /api/bitfinex/trades?symbol=tBTCUSD
Fetch Open Positions
h
Copy code
GET /api/bitfinex/positions
Fetch PnL Summary
http
Copy code
GET /api/bitfinex/pnl
⚠️ Open positions may return undefined PnL
Frontend must display "—", not 0.00

🧠 Multi-User Handling (No DB)
Each request carries:

API Key + Secret OR

Short-lived JWT referencing encrypted credentials

Backend remains fully stateless

Horizontal scaling supported

🌍 Tech Stack
Node.js

Express / Hono

Cloudflare Workers compatible

Native fetch

Node crypto

🔑 Environment Variables
env
Copy code
BITFINEX_BASE_URL=https://api.bitfinex.com
JWT_SECRET=your_secret
⚠️ Rate Limits
Subject to Bitfinex API limits

Backend should implement:

Retry with backoff

Optional in-memory caching