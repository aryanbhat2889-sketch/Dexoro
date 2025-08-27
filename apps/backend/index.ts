import express from 'express';
import { errorHandler } from './utils/error';
import { userRouter } from './routes/user.routes';
import { orderRouter } from './routes/order.routes';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/v1/user', userRouter);
app.use('/api/v1/order', orderRouter);

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

app.use(errorHandler);
