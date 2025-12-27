import { Router } from 'express';
import { getWallets } from '../controllers/wallet.controller';
import { getTrades } from '../controllers/trade.controller';
import { getPositions } from '../controllers/position.controller';
import { getPnL } from '../controllers/pnl.controller';

import { getOrders, getOrderHistory } from '../controllers/order.controller';
import { getLedgers } from '../controllers/ledger.controller';

const router = Router();

router.get('/wallets', getWallets);
router.get('/trades', getTrades);
router.get('/positions', getPositions);
router.get('/pnl', getPnL);
router.get('/orders', getOrders);
router.get('/orders/history', getOrderHistory);
router.get('/ledgers', getLedgers);

export default router;
