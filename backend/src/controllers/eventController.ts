import { Response } from 'express';
import Event from '../models/Event';
import UserEvent from '../models/UserEvent';
import { AuthRequest } from '../middleware/auth';
import { AppError, asyncHandler } from '../middleware/errorHandler';

function mockParticipantsCount(eventId: string): number {
  let hash = 0;
  for (let i = 0; i < eventId.length; i++) {
    hash = (hash + eventId.charCodeAt(i) * (i + 1)) % 1000;
  }
  return 150 + hash;
}

export const getEvents = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { platform, type, domain, search, page = '1', limit = '20' } = req.query;

  const filter: Record<string, unknown> = {};

  if (platform) filter.platform = platform;
  if (type) filter.type = type;
  if (domain) filter.domain = { $regex: domain, $options: 'i' };

  if (search && typeof search === 'string') {
    filter.$text = { $search: search };
  }

  const pageNum = Math.max(1, parseInt(page as string, 10));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit as string, 10)));
  const skip = (pageNum - 1) * limitNum;

  const [events, total] = await Promise.all([
    Event.find(filter)
      .sort(search ? { score: { $meta: 'textScore' } } : { startDate: 1 })
      .skip(skip)
      .limit(limitNum),
    Event.countDocuments(filter),
  ]);

  res.json({
    events,
    pagination: { page: pageNum, limit: limitNum, total, pages: Math.ceil(total / limitNum) },
  });
});

export const getEventById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const event = await Event.findById(req.params.id);
  if (!event) throw new AppError('Event not found', 404);

  const trackedCount = await UserEvent.countDocuments({ eventId: event._id });
  const participantsCount = Math.max(mockParticipantsCount(event._id.toString()), trackedCount);

  res.json({
    ...event.toObject(),
    participantsCount,
  });
});

export const getParticipantsCount = asyncHandler(async (req: AuthRequest, res: Response) => {
  const event = await Event.findById(req.params.id);
  if (!event) throw new AppError('Event not found', 404);

  const trackedCount = await UserEvent.countDocuments({ eventId: event._id });
  const count = Math.max(mockParticipantsCount(event._id.toString()), trackedCount);

  res.json({ count, eventId: event._id });
});

export const createEvent = asyncHandler(async (req: AuthRequest, res: Response) => {
  const event = await Event.create(req.body);
  res.status(201).json(event);
});

export const updateEvent = asyncHandler(async (req: AuthRequest, res: Response) => {
  const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!event) throw new AppError('Event not found', 404);
  res.json(event);
});

export const deleteEvent = asyncHandler(async (req: AuthRequest, res: Response) => {
  const event = await Event.findByIdAndDelete(req.params.id);
  if (!event) throw new AppError('Event not found', 404);
  res.json({ message: 'Event deleted successfully' });
});
