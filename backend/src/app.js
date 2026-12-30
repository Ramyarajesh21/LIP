import express from 'express';
import { config } from './config.js';
import { errorHandler, notFound } from './middleware/errors.js';
import { apiRouter } from './routes/api.js';

export const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: config.jsonBodyLimit, strict: true }));
app.use('/api', apiRouter);
app.use(notFound);
app.use(errorHandler);
