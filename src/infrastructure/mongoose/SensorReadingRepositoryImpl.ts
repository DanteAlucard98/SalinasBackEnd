import { SensorReadingRepository } from '../../domain/repositories/SensorReadingRepository';
import { SensorReading as SensorReadingEntity } from '../../domain/entities/SensorReading';
import SensorReadingModel from '../../models/SensorReading';

export class SensorReadingRepositoryImpl implements SensorReadingRepository {
  async create(reading: { deviceId: string; value: number; createdAt?: Date }): Promise<SensorReadingEntity> {
    const created = await SensorReadingModel.create({
      deviceId: reading.deviceId,
      value: reading.value,
      createdAt: reading.createdAt || new Date()
    });
    return {
      id: String(created._id),
      deviceId: created.deviceId,
      value: created.value,
      createdAt: (created.createdAt as Date) || new Date()
    };
  }

  async list(params?: { deviceId?: string; limit?: number }): Promise<SensorReadingEntity[]> {
    const query: any = params?.deviceId ? { deviceId: params.deviceId } : {};
    const items = await SensorReadingModel.find(query)
      .sort({ createdAt: -1 })
      .limit(params?.limit || 50)
      .lean();
    return items.map((d: any) => ({
      id: String(d._id),
      deviceId: d.deviceId,
      value: d.value,
      createdAt: (d.createdAt as Date) || new Date()
    }));
  }
}


