import mongoose, { Document, Schema, Types } from 'mongoose';

export type StageStatus = 'pending' | 'in_progress' | 'completed' | 'skipped';

export interface IStageProgress {
  status: StageStatus;
  date?: Date;
}

export interface IUserEvent extends Document {
  userId: Types.ObjectId;
  eventId: Types.ObjectId;
  progress: {
    registration: IStageProgress;
    teamFormation: IStageProgress;
    ideaSubmission: IStageProgress;
    pptUpload: IStageProgress;
    prototype: IStageProgress;
    finalSubmission: IStageProgress;
    results: IStageProgress;
    certificate: IStageProgress;
  };
  createdAt: Date;
  updatedAt: Date;
}

const stageProgressSchema = new Schema<IStageProgress>(
  {
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed', 'skipped'],
      default: 'pending',
    },
    date: { type: Date },
  },
  { _id: false }
);

const defaultProgress = () => ({
  registration: { status: 'pending' as StageStatus },
  teamFormation: { status: 'pending' as StageStatus },
  ideaSubmission: { status: 'pending' as StageStatus },
  pptUpload: { status: 'pending' as StageStatus },
  prototype: { status: 'pending' as StageStatus },
  finalSubmission: { status: 'pending' as StageStatus },
  results: { status: 'pending' as StageStatus },
  certificate: { status: 'pending' as StageStatus },
});

const progressSchema = new Schema(
  {
    registration: { type: stageProgressSchema, default: () => ({ status: 'pending' }) },
    teamFormation: { type: stageProgressSchema, default: () => ({ status: 'pending' }) },
    ideaSubmission: { type: stageProgressSchema, default: () => ({ status: 'pending' }) },
    pptUpload: { type: stageProgressSchema, default: () => ({ status: 'pending' }) },
    prototype: { type: stageProgressSchema, default: () => ({ status: 'pending' }) },
    finalSubmission: { type: stageProgressSchema, default: () => ({ status: 'pending' }) },
    results: { type: stageProgressSchema, default: () => ({ status: 'pending' }) },
    certificate: { type: stageProgressSchema, default: () => ({ status: 'pending' }) },
  },
  { _id: false }
);

const userEventSchema = new Schema<IUserEvent>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    eventId: { type: Schema.Types.ObjectId, ref: 'Event', required: true },
    progress: { type: progressSchema, default: defaultProgress },
  },
  { timestamps: true }
);

userEventSchema.index({ userId: 1, eventId: 1 }, { unique: true });

export const PROGRESS_STAGES = [
  'registration',
  'teamFormation',
  'ideaSubmission',
  'pptUpload',
  'prototype',
  'finalSubmission',
  'results',
  'certificate',
] as const;

export type ProgressStage = (typeof PROGRESS_STAGES)[number];

export default mongoose.model<IUserEvent>('UserEvent', userEventSchema);
