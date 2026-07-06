import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { MongoMemoryServer } from 'mongodb-memory-server';

dotenv.config();

let memoryServer: MongoMemoryServer | null = null;

const connectDB = async (): Promise<void> => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/eventshub';

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
    return;
  } catch (error) {
    console.warn('Primary MongoDB connection failed:', (error as Error).message);
  }

  if (process.env.NODE_ENV === 'production') {
    console.error('MongoDB is required in production');
    process.exit(1);
  }

  await mongoose.disconnect().catch(() => undefined);

  console.log('Starting in-memory MongoDB for local development (no Docker/local Mongo required)...');
  memoryServer = await MongoMemoryServer.create();
  const memoryUri = memoryServer.getUri('eventshub');
  await mongoose.connect(memoryUri);
  console.log('In-memory MongoDB connected');
};

export default connectDB;
