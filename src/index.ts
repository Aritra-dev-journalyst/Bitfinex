import express from 'express';
import cors from 'cors';
import { CONFIG } from './config';
import bitfinexRoutes from './routes/bitfinex.routes';
import authRoutes from './routes/auth.routes';

const app = express();

app.use(cors());
app.use(express.json());

// Health Check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Auth Routes
app.use('/api/auth', authRoutes);

// Bitfinex Routes
app.use('/api/bitfinex', bitfinexRoutes);

app.listen(CONFIG.PORT, () => {
    console.log(`Server is running on port ${CONFIG.PORT}`);
});
