import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db';
import { errorHandler } from './middleware/errorHandler';
import { seedEvents } from './lib/seedEvents';
import { seedDemoUser } from './lib/seedDemoUser';
import Event from './models/Event';

import authRoutes from './routes/authRoutes';
import eventRoutes from './routes/eventRoutes';
import userEventRoutes from './routes/userEventRoutes';
import teamRoutes from './routes/teamRoutes';
import notificationRoutes from './routes/notificationRoutes';
import recommendationRoutes from './routes/recommendationRoutes';
import integrationRoutes from './routes/integrationRoutes';
import dashboardRoutes from './routes/dashboardRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/user-events', userEventRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/integrations', integrationRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use(errorHandler);

const start = async (): Promise<void> => {
  await connectDB();

  const eventCount = await Event.countDocuments();
  if (eventCount === 0) {
    const seeded = await seedEvents();
    console.log(`Auto-seeded ${seeded} events`);
  }

  await seedDemoUser();

  app.listen(PORT, () => {
    console.log(`EventsHub API running on port ${PORT}`);
  });
};

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

export default app;
