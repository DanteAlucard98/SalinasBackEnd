import mongoose from 'mongoose';
import SensorReading from '../../models/SensorReading';

describe('SensorReading Model', () => {
  it('should create a sensor reading with valid data', async () => {
    const sensorData = {
      deviceId: 'sensor-temp-001',
      value: 25.5,
    };

    const sensorReading = new SensorReading(sensorData);
    const savedReading = await sensorReading.save();

    expect(savedReading._id).toBeDefined();
    expect(savedReading.deviceId).toBe(sensorData.deviceId);
    expect(savedReading.value).toBe(sensorData.value);
    expect(savedReading.createdAt).toBeDefined();
  });

  it('should require deviceId', async () => {
    const sensorData = {
      value: 25.5,
    };

    const sensorReading = new SensorReading(sensorData);
    
    await expect(sensorReading.save()).rejects.toThrow();
  });

  it('should require value', async () => {
    const sensorData = {
      deviceId: 'sensor-temp-001',
    };

    const sensorReading = new SensorReading(sensorData);
    
    await expect(sensorReading.save()).rejects.toThrow();
  });

  it('should accept different device types', async () => {
    const tempSensor = new SensorReading({
      deviceId: 'sensor-temp-001',
      value: 25.5,
    });

    const humSensor = new SensorReading({
      deviceId: 'sensor-hum-001',
      value: 60.0,
    });

    await expect(tempSensor.save()).resolves.toBeDefined();
    await expect(humSensor.save()).resolves.toBeDefined();
  });
});
