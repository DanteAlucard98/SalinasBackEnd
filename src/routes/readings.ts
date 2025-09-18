import { Router, Request, Response } from 'express';
import { SensorReadingRepositoryImpl } from '../infrastructure/mongoose/SensorReadingRepositoryImpl';
import { CreateReading } from '../application/usecases/CreateReading';
import { ListReadings } from '../application/usecases/ListReadings';
import { broadcastSensorReading } from '../server';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const { deviceId, limit } = req.query as { deviceId?: string; limit?: string };
    const repo = new SensorReadingRepositoryImpl();
    const usecase = new ListReadings(repo);
    const items = await usecase.execute({ deviceId, limit: limit ? Number(limit) : undefined });
    res.json({ ok: true, items });
  } catch (err: any) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const { deviceId, value } = req.body as { deviceId?: string; value?: number };
    const repo = new SensorReadingRepositoryImpl();
    const usecase = new CreateReading(repo);
    const created = await usecase.execute({ deviceId: deviceId as string, value: value as number });
    
    // Broadcast the new reading via Socket.IO
    broadcastSensorReading(created);
    
    res.status(201).json({ ok: true, item: created });
  } catch (err: any) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Get latest readings for dashboard
router.get('/latest', async (req: Request, res: Response) => {
  try {
    const { limit = '10' } = req.query as { limit?: string };
    const repo = new SensorReadingRepositoryImpl();
    const usecase = new ListReadings(repo);
    const items = await usecase.execute({ limit: Number(limit) });
    res.json({ ok: true, items });
  } catch (err: any) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Get readings by device
router.get('/device/:deviceId', async (req: Request, res: Response) => {
  try {
    const { deviceId } = req.params;
    const { limit = '50' } = req.query as { limit?: string };
    const repo = new SensorReadingRepositoryImpl();
    const usecase = new ListReadings(repo);
    const items = await usecase.execute({ deviceId, limit: Number(limit) });
    res.json({ ok: true, items });
  } catch (err: any) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

export default router;


