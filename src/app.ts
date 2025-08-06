import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import helmet from 'helmet';
import visitRoutesV1 from './api/v1/visits';
import { errorHandler } from './middlewares/errorHandler';
import { userHandler } from './middlewares/userHandler';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use(userHandler);

app.use('/api/v1/visits', visitRoutesV1);

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.use(errorHandler);

export default app;
