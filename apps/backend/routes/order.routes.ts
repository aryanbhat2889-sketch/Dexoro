import { Router } from 'express';
import { orderOpen } from '../controllers/order.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

export const orderRouter = Router();

orderRouter.post('/open', authMiddleware, orderOpen);
