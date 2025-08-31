import express from 'express';
import { errorHandler } from './utils/error';
import { userRouter } from './routes/user.routes';
import { orderRouter } from './routes/order.routes';
import cors from 'cors';
import { candleRouter } from './routes/candles.routes';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(
  cors({
    origin: 'http://localhost:3002',
    methods: ['GET', 'POST'],
  })
);
app.use('/api/v1/user', userRouter);
app.use('/api/v1/order', orderRouter);
app.use('/api/v1/candles', candleRouter);

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

app.use(errorHandler);
