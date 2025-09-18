import mongoose, { Document, Model } from 'mongoose';

export interface SensorReadingAttrs {
  deviceId: string;
  value: number;
  createdAt?: Date;
}

export interface SensorReadingDoc extends Document, SensorReadingAttrs {}

const SensorReadingSchema = new mongoose.Schema<SensorReadingDoc>({
  deviceId: { type: String, required: true, index: true },
  value: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

const SensorReading: Model<SensorReadingDoc> = mongoose.model<SensorReadingDoc>('SensorReading', SensorReadingSchema);
export default SensorReading;


