import mongoose, { Document, Schema } from 'mongoose';

export type EventPlatform = 'Devfolio' | 'Devpost' | 'Hack2Skill' | 'Unstop' | 'Kaggle';
export type EventType = 'hackathon' | 'competition' | 'workshop' | 'conference' | 'bootcamp';

export interface IEvent extends Document {
  title: string;
  description: string;
  platform: EventPlatform;
  type: EventType;
  domain: string;
  startDate: Date;
  endDate: Date;
  registrationDeadline: Date;
  url: string;
  imageUrl: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    platform: {
      type: String,
      required: true,
      enum: ['Devfolio', 'Devpost', 'Hack2Skill', 'Unstop', 'Kaggle'],
    },
    type: {
      type: String,
      required: true,
      enum: ['hackathon', 'competition', 'workshop', 'conference', 'bootcamp'],
    },
    domain: { type: String, required: true, trim: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    registrationDeadline: { type: Date, required: true },
    url: { type: String, required: true },
    imageUrl: { type: String, default: '' },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

eventSchema.index({ title: 'text', description: 'text', tags: 'text' });
eventSchema.index({ platform: 1, type: 1, domain: 1 });

export default mongoose.model<IEvent>('Event', eventSchema);
