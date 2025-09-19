import { CreateReading } from '../../application/usecases/CreateReading';
import { SensorReadingRepositoryImpl } from '../../infrastructure/mongoose/SensorReadingRepositoryImpl';
import SensorReading from '../../models/SensorReading';

describe('CreateReading Use Case', () => {
  let createReading: CreateReading;
  let repository: SensorReadingRepositoryImpl;

  beforeEach(() => {
    repository = new SensorReadingRepositoryImpl();
    createReading = new CreateReading(repository);
  });

  it('should create a sensor reading successfully', async () => {
    const data = {
      deviceId: 'sensor-temp-001',
      value: 25.5,
    };

    const result = await createReading.execute(data);

    expect(result).toBeDefined();
    expect(result.deviceId).toBe(data.deviceId);
    expect(result.value).toBe(data.value);
    expect(result.id).toBeDefined();
    expect(result.createdAt).toBeDefined();
  });

  it('should throw error for missing deviceId', async () => {
    const data = {
      deviceId: '',
      value: 25.5,
    };

    await expect(createReading.execute(data)).rejects.toThrow();
  });

  it('should throw error for invalid value', async () => {
    const data = {
      deviceId: 'sensor-temp-001',
      value: NaN,
    };

    await expect(createReading.execute(data)).rejects.toThrow();
  });

  it('should create readings for different devices', async () => {
    const tempData = {
      deviceId: 'sensor-temp-001',
      value: 25.5,
    };

    const humData = {
      deviceId: 'sensor-hum-001',
      value: 60.0,
    };

    const tempResult = await createReading.execute(tempData);
    const humResult = await createReading.execute(humData);

    expect(tempResult.deviceId).toBe('sensor-temp-001');
    expect(humResult.deviceId).toBe('sensor-hum-001');
  });
});
