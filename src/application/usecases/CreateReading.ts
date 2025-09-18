import { SensorReading } from '../../domain/entities/SensorReading';
import { SensorReadingRepository } from '../../domain/repositories/SensorReadingRepository';

export class CreateReading {
  private repository: SensorReadingRepository;

  constructor(repository: SensorReadingRepository) {
    this.repository = repository;
  }

  async execute(input: { deviceId: string; value: number }): Promise<SensorReading> {
    if (!input.deviceId || input.value === undefined) {
      throw new Error('deviceId and value are required');
    }
    return this.repository.create({ deviceId: input.deviceId, value: input.value });
  }
}


