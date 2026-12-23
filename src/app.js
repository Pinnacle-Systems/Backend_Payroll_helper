import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import { routes } from './routes/index.js';
import { errorHandler, notFound } from './middleware/errors.js';

const LOCAL_NETWORK =
  /^https?:\/\/(localhost|127\.0\.0\.1|10(\.\d+){3}|192\.168(\.\d+){2}|172\.(1[6-9]|2\d|3[01])(\.\d+){2})(:\d+)?$/;

export const app = express();

app.use(cors({ origin: config.corsOrigins.length ? config.corsOrigins : LOCAL_NETWORK }));
app.use(express.json({ limit: '1mb' }));

app.use((req, res, next) => {
  const { method, path } = req; // routers change req.path later
  res.on('finish', () => console.log(`${method} ${path} -> ${res.statusCode}`));
  next();
});

app.use('/api', routes);


app.use(notFound);
app.use(errorHandler);
