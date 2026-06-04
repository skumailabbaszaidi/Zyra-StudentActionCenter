import express from 'express';
import cors from 'cors';
import router from './routes';
import requestId from './middlewares/requestId';
import requestLogger from './middlewares/requestLogger';
import errorHandler from './middlewares/error';

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestId);
app.use(requestLogger);

app.use('/api', router);

app.use(errorHandler);

export default app;
