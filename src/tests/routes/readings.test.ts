import request from 'supertest';
import express from 'express';
import SensorReading from '../../models/SensorReading';

// Mock the broadcastSensorReading function
jest.mock('../../server', () => ({
  broadcastSensorReading: jest.fn(),
}));

import readingsRouter from '../../routes/readings';

const app = express();
app.use(express.json());
app.use('/api/readings', readingsRouter);

describe('Readings API Routes', () => {
  describe('POST /api/readings', () => {
    it('should create a new sensor reading', async () => {
      const sensorData = {
        deviceId: 'sensor-temp-001',
        value: 25.5,
      };

      const response = await request(app)
        .post('/api/readings')
        .send(sensorData)
        .expect(201);

      expect(response.body.ok).toBe(true);
      expect(response.body.item.deviceId).toBe(sensorData.deviceId);
      expect(response.body.item.value).toBe(sensorData.value);
      expect(response.body.item.id).toBeDefined();
    });

    it('should return error for missing deviceId', async () => {
      const sensorData = {
        value: 25.5,
      };

      const response = await request(app)
        .post('/api/readings')
        .send(sensorData)
        .expect(500);

      expect(response.body.ok).toBe(false);
      expect(response.body.error).toBeDefined();
    });

    it('should return error for missing value', async () => {
      const sensorData = {
        deviceId: 'sensor-temp-001',
      };

      const response = await request(app)
        .post('/api/readings')
        .send(sensorData)
        .expect(500);

      expect(response.body.ok).toBe(false);
      expect(response.body.error).toBeDefined();
    });
  });

  describe('GET /api/readings', () => {
    it('should return all sensor readings', async () => {
      // Crear algunos datos de prueba
      await SensorReading.create([
        { deviceId: 'sensor-temp-001', value: 25.5 },
        { deviceId: 'sensor-hum-001', value: 60.0 },
      ]);

      const response = await request(app)
        .get('/api/readings')
        .expect(200);

      expect(response.body.ok).toBe(true);
      expect(response.body.items).toHaveLength(2);
    });

    it('should return empty array when no readings exist', async () => {
      const response = await request(app)
        .get('/api/readings')
        .expect(200);

      expect(response.body.ok).toBe(true);
      expect(response.body.items).toHaveLength(0);
    });
  });

  describe('GET /api/readings/latest', () => {
    it('should return the latest sensor readings', async () => {
      // Crear datos de prueba con diferentes fechas
      const olderReading = await SensorReading.create({
        deviceId: 'sensor-temp-001',
        value: 20.0,
      });

      // Esperar un poco para asegurar diferencia de tiempo
      await new Promise(resolve => setTimeout(resolve, 100));

      const newerReading = await SensorReading.create({
        deviceId: 'sensor-temp-001',
        value: 25.0,
      });

      const response = await request(app)
        .get('/api/readings/latest')
        .expect(200);

      expect(response.body.ok).toBe(true);
      expect(response.body.items).toHaveLength(2);
      expect(response.body.items[0].id).toBe(newerReading.id);
      expect(response.body.items[0].value).toBe(25.0);
    });
  });

  describe('GET /api/readings/device/:deviceId', () => {
    it('should return readings for specific device', async () => {
      const deviceId = 'sensor-temp-001';
      
      // Crear datos de prueba
      await SensorReading.create([
        { deviceId, value: 20.0 },
        { deviceId, value: 25.0 },
        { deviceId: 'sensor-hum-001', value: 60.0 }, // Diferente dispositivo
      ]);

      const response = await request(app)
        .get(`/api/readings/device/${deviceId}`)
        .expect(200);

      expect(response.body.ok).toBe(true);
      expect(response.body.items).toHaveLength(2);
      expect(response.body.items.every((item: any) => item.deviceId === deviceId)).toBe(true);
    });

    it('should return empty array for non-existent device', async () => {
      const response = await request(app)
        .get('/api/readings/device/non-existent')
        .expect(200);

      expect(response.body.ok).toBe(true);
      expect(response.body.items).toHaveLength(0);
    });
  });
});
