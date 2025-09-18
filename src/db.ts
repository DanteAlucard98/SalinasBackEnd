import mongoose, { Connection } from 'mongoose';

let isConnected = false;

export async function connectToDatabase(mongoUri?: string): Promise<Connection> {
  if (isConnected) {
    return mongoose.connection;
  }
  const uri = mongoUri || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/backend_sensors';
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri);
  isConnected = true;
  return mongoose.connection;
}


