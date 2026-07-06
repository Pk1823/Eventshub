import { Response } from 'express';
import UserEvent, { PROGRESS_STAGES, ProgressStage } from '../models/UserEvent';
import { AuthRequest } from '../middleware/auth';
import { AppError, asyncHandler } from '../middleware/errorHandler';

export const getUserEvents = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw new AppError('Not authorized', 401);

  const userEvents = await UserEvent.find({ userId: req.user._id })
    .populate('eventId')
    .sort({ updatedAt: -1 });

  res.json(userEvents);
});

export const trackEvent = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw new AppError('Not authorized', 401);

  const { eventId } = req.body;
  if (!eventId) throw new AppError('eventId is required', 400);

  const existing = await UserEvent.findOne({ userId: req.user._id, eventId });
  if (existing) {
    res.json(existing);
    return;
  }

  const userEvent = await UserEvent.create({
    userId: req.user._id,
    eventId,
  });

  const populated = await userEvent.populate('eventId');
  res.status(201).json(populated);
});

export const updateStage = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw new AppError('Not authorized', 401);

  const { stage, status } = req.body;
  const { id } = req.params;

  if (!stage || !PROGRESS_STAGES.includes(stage as ProgressStage)) {
    throw new AppError(`Invalid stage. Must be one of: ${PROGRESS_STAGES.join(', ')}`, 400);
  }

  const validStatuses = ['pending', 'in_progress', 'completed', 'skipped'];
  if (!status || !validStatuses.includes(status)) {
    throw new AppError(`Invalid status. Must be one of: ${validStatuses.join(', ')}`, 400);
  }

  const userEvent = await UserEvent.findOne({ _id: id, userId: req.user._id });
  if (!userEvent) throw new AppError('User event not found', 404);

  const stageKey = stage as ProgressStage;
  userEvent.progress[stageKey] = {
    status,
    date: status === 'completed' || status === 'in_progress' ? new Date() : undefined,
  };

  await userEvent.save();
  const populated = await userEvent.populate('eventId');
  res.json(populated);
});

export const getUserEventById = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw new AppError('Not authorized', 401);

  const userEvent = await UserEvent.findOne({
    _id: req.params.id,
    userId: req.user._id,
  }).populate('eventId');

  if (!userEvent) throw new AppError('User event not found', 404);
  res.json(userEvent);
});

export const untrackEvent = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw new AppError('Not authorized', 401);

  const userEvent = await UserEvent.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!userEvent) throw new AppError('User event not found', 404);
  res.json({ message: 'Event untracked successfully' });
});
