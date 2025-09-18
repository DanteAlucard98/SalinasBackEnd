import 'dotenv/config';
import express, { Request, Response } from 'express';
import http from 'http';
import cors from 'cors';
import { Server as SocketIOServer } from 'socket.io';
import { connectToDatabase } from './db';
import readingsRouter from './routes/readings';
import SensorReading from './models/SensorReading';

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());
app.use('/api/readings', readingsRouter);

app.get('/', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Backend Sensors API with Socket.IO + TS' });
});

const httpServer = http.createServer(app);

const io = new SocketIOServer(httpServer, {
  cors: { origin: process.env.CORS_ORIGIN || '*', methods: ['GET', 'POST'] }
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('ping', (payload) => {
    socket.emit('pong', { received: payload, at: new Date().toISOString() });
  });

  // Listen for get-sensor-data requests
  socket.on('get-sensor-data', async (data) => {
    try {
      const { deviceId, limit = 50 } = data;
      const query: any = deviceId ? { deviceId } : {};
      const items = await SensorReading.find(query)
        .sort({ createdAt: -1 })
        .limit(Number(limit))
        .lean();
      
      const formattedItems = items.map((item: any) => ({
        _id: item._id,
        deviceId: item.deviceId,
        value: item.value,
        createdAt: item.createdAt
      }));
      
      socket.emit('sensor-data-response', { ok: true, items: formattedItems });
    } catch (error: any) {
      socket.emit('sensor-data-response', { ok: false, error: error.message });
    }
  });

  socket.on('disconnect', (reason) => {
    console.log('Client disconnected:', socket.id, reason);
  });
});

// Function to broadcast sensor readings to all connected clients
export const broadcastSensorReading = (reading: any) => {
  io.emit('sensor-reading', {
    _id: reading._id,
    deviceId: reading.deviceId,
    value: reading.value,
    createdAt: reading.createdAt
  });
};

connectToDatabase(process.env.MONGO_URI)
  .then(() => {
    // Ensure indexes are created using createIndex to avoid deprecation warnings
    SensorReading.collection.createIndex({ deviceId: 1 }).catch(() => {});
    httpServer.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });


