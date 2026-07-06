import { Response } from 'express';
import Notification from '../models/Notification';
import { AuthRequest } from '../middleware/auth';
import { AppError, asyncHandler } from '../middleware/errorHandler';

export const getNotifications = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw new AppError('Not authorized', 401);

  const { read } = req.query;
  const filter: Record<string, unknown> = { userId: req.user._id };
  if (read !== undefined) filter.read = read === 'true';

  const notifications = await Notification.find(filter)
    .populate('eventId', 'title')
    .sort({ createdAt: -1 });

  res.json(notifications);
});

export const createNotification = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { userId, title, message, type, priority, eventId, dueDate } = req.body;

  if (!userId || !title || !message) {
    throw new AppError('userId, title, and message are required', 400);
  }

  const notification = await Notification.create({
    userId,
    title,
    message,
    type: type || 'update',
    priority: priority || 'medium',
    eventId,
    dueDate,
  });

  res.status(201).json(notification);
});

export const markAsRead = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw new AppError('Not authorized', 401);

  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { read: true },
    { new: true }
  );

  if (!notification) throw new AppError('Notification not found', 404);
  res.json(notification);
});

export const markAllAsRead = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw new AppError('Not authorized', 401);

  await Notification.updateMany({ userId: req.user._id, read: false }, { read: true });
  res.json({ message: 'All notifications marked as read' });
});

export const deleteNotification = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw new AppError('Not authorized', 401);

  const notification = await Notification.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!notification) throw new AppError('Notification not found', 404);
  res.json({ message: 'Notification deleted' });
});
