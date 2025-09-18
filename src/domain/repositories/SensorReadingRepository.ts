import { SensorReading } from '../entities/SensorReading';

export interface SensorReadingRepository {
  create(reading: Omit<SensorReading, 'id' | 'createdAt'> & { createdAt?: Date }): Promise<SensorReading>;
  list(params?: { deviceId?: string; limit?: number }): Promise<SensorReading[]>;
}


