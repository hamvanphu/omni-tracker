import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes';
import { startCronJobs } from './services/cron';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Request logger
app.use((req, _res, next) => {
  console.log(`[REQ] ${req.method} ${req.url}`);
  next();
});

// Simple test endpoint
app.get('/ping', (_req, res) => {
  res.json({ pong: true });
});

// Bind routes
app.use('/api', routes);

// Start the cron worker
startCronJobs();

app.listen(PORT, () => {
  console.log(`Backend is running on http://localhost:${PORT}`);
});
