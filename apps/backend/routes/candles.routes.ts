import { Router } from 'express';
import { getCandles } from '../controllers/candles.controller';

export const candleRouter = Router();

candleRouter.post('/', getCandles);
