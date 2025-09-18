import { SensorReading } from '../../domain/entities/SensorReading';
import { SensorReadingRepository } from '../../domain/repositories/SensorReadingRepository';

export class ListReadings {
  private repository: SensorReadingRepository;

  constructor(repository: SensorReadingRepository) {
    this.repository = repository;
  }

  async execute(params?: { deviceId?: string; limit?: number }): Promise<SensorReading[]> {
    return this.repository.list({ deviceId: params?.deviceId, limit: params?.limit });
  }
}


