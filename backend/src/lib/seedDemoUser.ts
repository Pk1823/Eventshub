import bcrypt from 'bcryptjs';
import User from '../models/User';
import Event, { IEvent } from '../models/Event';
import UserEvent, { ProgressStage } from '../models/UserEvent';
import Notification from '../models/Notification';

export const DEMO_EMAIL = 'demo@eventshub.ai';
export const DEMO_PASSWORD = 'demo123';

type StageConfig = Partial<
  Record<ProgressStage, { status: 'pending' | 'in_progress' | 'completed' | 'skipped'; date?: Date }>
>;

async function createUserEventWithProgress(
  userId: string,
  eventId: string,
  stages: StageConfig,
) {
  const progress: Record<string, { status: string; date?: Date }> = {
    registration: { status: 'pending' },
    teamFormation: { status: 'pending' },
    ideaSubmission: { status: 'pending' },
    pptUpload: { status: 'pending' },
    prototype: { status: 'pending' },
    finalSubmission: { status: 'pending' },
    results: { status: 'pending' },
    certificate: { status: 'pending' },
  };

  for (const [stage, value] of Object.entries(stages)) {
    progress[stage] = value;
  }

  return UserEvent.create({
    userId,
    eventId,
    progress,
  });
}

export async function seedDemoUser(): Promise<void> {
  const existing = await User.findOne({ email: DEMO_EMAIL });
  if (existing) return;

  const now = new Date();
  let events = await Event.find({ endDate: { $gte: now } }).sort({ startDate: 1 }).limit(5);
  if (events.length < 3) {
    events = await Event.find().sort({ startDate: 1 }).limit(5);
  }
  if (events.length < 3) return;

  const hashedPassword = await bcrypt.hash(DEMO_PASSWORD, 10);
  const user = await User.create({
    name: 'Demo User',
    email: DEMO_EMAIL,
    password: hashedPassword,
    skills: ['React', 'Node.js', 'Python', 'Machine Learning'],
    interests: ['AI/ML', 'Web3', 'Open Source', 'Hackathons'],
    avatar: '',
  });

  const userId = user._id.toString();

  await createUserEventWithProgress(userId, events[0]._id.toString(), {
    registration: { status: 'completed', date: new Date('2026-01-10') },
    teamFormation: { status: 'completed', date: new Date('2026-01-12') },
    ideaSubmission: { status: 'in_progress', date: new Date('2026-01-15') },
  });

  await createUserEventWithProgress(userId, events[1]._id.toString(), {
    registration: { status: 'completed', date: new Date('2026-02-01') },
    teamFormation: { status: 'completed', date: new Date('2026-02-03') },
    ideaSubmission: { status: 'completed', date: new Date('2026-02-05') },
    pptUpload: { status: 'completed', date: new Date('2026-02-08') },
    prototype: { status: 'in_progress', date: new Date('2026-02-10') },
  });

  await createUserEventWithProgress(userId, events[2]._id.toString(), {
    registration: { status: 'completed', date: new Date('2026-03-01') },
  });

  await Notification.insertMany([
    {
      userId: user._id,
      title: 'Registration closing soon',
      message: `Registration for ${events[0].title} closes in 3 days. Don't miss out!`,
      type: 'deadline',
      priority: 'high',
      read: false,
      eventId: events[0]._id,
      dueDate: events[0].registrationDeadline,
    },
    {
      userId: user._id,
      title: 'Team formation reminder',
      message: `Have you formed your team for ${events[1].title}? Find teammates in the Team workspace.`,
      type: 'team',
      priority: 'medium',
      read: false,
      eventId: events[1]._id,
    },
    {
      userId: user._id,
      title: 'Prototype milestone due',
      message: `Your prototype submission for ${events[1].title} is due this week.`,
      type: 'reminder',
      priority: 'high',
      read: true,
      eventId: events[1]._id,
    },
    {
      userId: user._id,
      title: 'New event recommendation',
      message: 'Based on your AI/ML interests, check out Hack2Skill AI Innovation Challenge.',
      type: 'update',
      priority: 'low',
      read: false,
    },
  ]);

  console.log(`Seeded demo user: ${DEMO_EMAIL}`);
}

const SAMPLE_PLATFORMS = ['Unstop', 'Devfolio', 'Devpost', 'Hack2Skill', 'Kaggle'] as const;

async function pickEventsAcrossPlatforms(limit = 4): Promise<IEvent[]> {
  const now = new Date();
  const selected: IEvent[] = [];

  for (const platform of SAMPLE_PLATFORMS) {
    if (selected.length >= limit) break;

    const event =
      (await Event.findOne({ platform, endDate: { $gte: now } }).sort({ startDate: 1 })) ??
      (await Event.findOne({ platform }).sort({ startDate: -1 }));

    if (event && !selected.some((existing) => existing._id.equals(event._id))) {
      selected.push(event);
    }
  }

  if (selected.length === 0) {
    return Event.find().sort({ startDate: 1 }).limit(limit);
  }

  return selected;
}

export async function seedSampleUserEvents(userId: string): Promise<void> {
  const existing = await UserEvent.countDocuments({ userId });
  if (existing > 0) return;

  const events = await pickEventsAcrossPlatforms(4);
  if (events.length === 0) return;

  await createUserEventWithProgress(userId, events[0]._id.toString(), {
    registration: { status: 'completed', date: new Date() },
    teamFormation: { status: 'in_progress', date: new Date() },
  });

  for (let i = 1; i < events.length; i += 1) {
    await createUserEventWithProgress(userId, events[i]._id.toString(), {
      registration: { status: i === 1 ? 'in_progress' : 'pending', date: i === 1 ? new Date() : undefined },
    });
  }
}

/** Backfill sample events for existing users who have none yet (e.g. registered before seeding). */
export async function ensureSampleUserEvents(userId: string): Promise<void> {
  await seedSampleUserEvents(userId);
}
