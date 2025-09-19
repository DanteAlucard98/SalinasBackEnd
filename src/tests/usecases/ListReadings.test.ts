import { ListReadings } from '../../application/usecases/ListReadings';
import { SensorReadingRepositoryImpl } from '../../infrastructure/mongoose/SensorReadingRepositoryImpl';
import SensorReading from '../../models/SensorReading';

describe('ListReadings Use Case', () => {
  let listReadings: ListReadings;
  let repository: SensorReadingRepositoryImpl;

  beforeEach(() => {
    repository = new SensorReadingRepositoryImpl();
    listReadings = new ListReadings(repository);
  });

  it('should return all readings when no filters provided', async () => {
    // Crear datos de prueba
    await SensorReading.create([
      { deviceId: 'sensor-temp-001', value: 25.5 },
      { deviceId: 'sensor-hum-001', value: 60.0 },
    ]);

    const result = await listReadings.execute({});

    expect(result).toHaveLength(2);
    expect(result[0].deviceId).toBeDefined();
    expect(result[0].value).toBeDefined();
  });

  it('should return empty array when no readings exist', async () => {
    const result = await listReadings.execute({});

    expect(result).toHaveLength(0);
  });

  it('should filter by deviceId when provided', async () => {
    const targetDeviceId = 'sensor-temp-001';
    
    // Crear datos de prueba
    await SensorReading.create([
      { deviceId: targetDeviceId, value: 25.5 },
      { deviceId: 'sensor-hum-001', value: 60.0 },
      { deviceId: targetDeviceId, value: 26.0 },
    ]);

    const result = await listReadings.execute({ deviceId: targetDeviceId });

    expect(result).toHaveLength(2);
    expect(result.every(reading => reading.deviceId === targetDeviceId)).toBe(true);
  });

  it('should limit results when limit is provided', async () => {
    // Crear más datos de los que queremos retornar
    const readings = Array.from({ length: 5 }, (_, i) => ({
      deviceId: 'sensor-temp-001',
      value: 20 + i,
    }));

    await SensorReading.create(readings);

    const result = await listReadings.execute({ limit: 3 });

    expect(result).toHaveLength(3);
  });

  it('should return readings sorted by createdAt descending', async () => {
    // Crear datos con diferentes fechas
    const first = await SensorReading.create({
      deviceId: 'sensor-temp-001',
      value: 20.0,
    });

    // Esperar un poco para asegurar diferencia de tiempo
    await new Promise(resolve => setTimeout(resolve, 100));

    const second = await SensorReading.create({
      deviceId: 'sensor-temp-001',
      value: 25.0,
    });

    const result = await listReadings.execute({});

    expect(result).toHaveLength(2);
    expect(result[0].id).toBe(second.id);
    expect(result[1].id).toBe(first.id);
  });
});
