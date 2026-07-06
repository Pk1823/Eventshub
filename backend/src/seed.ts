import dotenv from 'dotenv';
import connectDB from './config/db';
import { seedEvents } from './lib/seedEvents';
import { seedDemoUser } from './lib/seedDemoUser';

dotenv.config();

const run = async (): Promise<void> => {
  await connectDB();
  const count = await seedEvents(true);
  console.log(`Seeded ${count} events successfully`);
  await seedDemoUser();
  process.exit(0);
};

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
