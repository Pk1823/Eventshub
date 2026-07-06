import { Response } from 'express';
import UserEvent from '../models/UserEvent';
import Notification from '../models/Notification';
import Team from '../models/Team';
import { IEvent } from '../models/Event';
import { AuthRequest } from '../middleware/auth';
import { AppError, asyncHandler } from '../middleware/errorHandler';

export const getDashboardSummary = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw new AppError('Not authorized', 401);

  const userId = req.user._id;
  const now = new Date();
  const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const [userEvents, unreadNotifications, teams] = await Promise.all([
    UserEvent.find({ userId }).populate('eventId'),
    Notification.countDocuments({ userId, read: false }),
    Team.find({ 'members.userId': userId }),
  ]);

  let activeEvents = 0;
  let upcomingDeadlines = 0;
  let completedEvents = 0;
  const deadlines: Array<{
    id: string;
    eventId: string;
    eventTitle: string;
    label: string;
    dueDate: Date;
  }> = [];

  for (const ue of userEvents) {
    const event = ue.eventId as unknown as IEvent | null;
    if (!event?.endDate) continue;

    const endDate = new Date(event.endDate);
    const regDeadline = new Date(event.registrationDeadline);

    if (endDate >= now) activeEvents += 1;
    if (ue.progress.certificate?.status === 'completed') completedEvents += 1;

    if (regDeadline >= now && regDeadline <= weekFromNow) {
      upcomingDeadlines += 1;
    }

    if (regDeadline >= now) {
      deadlines.push({
        id: ue._id.toString(),
        eventId: event._id.toString(),
        eventTitle: event.title,
        label: 'Registration Deadline',
        dueDate: regDeadline,
      });
    }
  }

  deadlines.sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());

  const teamMembers = teams.reduce((sum, team) => sum + team.members.length, 0);

  const platformMap = new Map<
    string,
    { platform: string; eventCount: number; activeCount: number }
  >();

  for (const ue of userEvents) {
    const event = ue.eventId as unknown as IEvent | null;
    if (!event?.platform) continue;

    const key = event.platform;
    const current = platformMap.get(key) ?? {
      platform: key,
      eventCount: 0,
      activeCount: 0,
    };

    current.eventCount += 1;
    if (event.endDate && new Date(event.endDate) >= now) {
      current.activeCount += 1;
    }
    platformMap.set(key, current);
  }

  const platforms = Array.from(platformMap.values()).sort(
    (a, b) => b.eventCount - a.eventCount,
  );

  res.json({
    activeEvents,
    upcomingDeadlines,
    completedEvents,
    teamMembers,
    unreadNotifications,
    deadlines: deadlines.slice(0, 8),
    platforms,
  });
});
