import express from 'express';
import cors from 'cors';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: 'ok' });
});

app.get((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

app.use(errorHandler);

export default app;

