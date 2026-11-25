import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import { env } from './config/env';
import routes from './routes';
import { errorHandler } from './middlewares/errorHandler';

const app: Application = express();

// Middlewares
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow all in development or check allowed list
      callback(null, true);
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Root info
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    name: 'E-Ayurvedic AI Doctor System API Gateway',
    version: '1.0.0',
    documentation: '/docs',
    endpoints: `${env.API_PREFIX}/health`,
    timestamp: new Date().toISOString(),
  });
});

// Mount Central API Routes
app.use(env.API_PREFIX, routes);

// Global Error Handler
app.use(errorHandler);

export default app;
