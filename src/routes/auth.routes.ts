import { Router } from 'express';
import { authenticate } from '../controllers/auth.controller';

const router = Router();

router.post('/bitfinex', authenticate);

export default router;
