import { env } from './env';

export async function connectDB(): Promise<any> {
  try {
    const mongoose = require('mongoose');
    const conn = await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 3000,
      autoIndex: true,
    });
    console.log(`[Database] MongoDB Atlas Connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error: any) {
    console.log(`[Database] MongoDB connection bypassed (using unified persistent document store at /data): ${error.message}`);
    return null;
  }
}

export async function disconnectDB(): Promise<void> {
  try {
    const mongoose = require('mongoose');
    await mongoose.disconnect();
  } catch {
    // Ignore
  }
}
