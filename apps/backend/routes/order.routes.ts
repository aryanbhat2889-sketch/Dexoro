import { Router } from 'express';
import { orderOpen } from '../controllers/order.controller';

export const orderRouter = Router();

orderRouter.post('/open', orderOpen);
