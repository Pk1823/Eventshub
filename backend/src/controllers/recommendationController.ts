import { Response } from 'express';
import Event from '../models/Event';
import User from '../models/User';
import { AuthRequest } from '../middleware/auth';
import { AppError, asyncHandler } from '../middleware/errorHandler';

interface ScoredEvent {
  event: InstanceType<typeof Event>;
  score: number;
  matchReasons: string[];
}

const calculateMatchScore = (
  eventTags: string[],
  eventDomain: string,
  userSkills: string[],
  userInterests: string[]
): { score: number; reasons: string[] } => {
  let score = 0;
  const reasons: string[] = [];
  const normalizedTags = eventTags.map((t) => t.toLowerCase());
  const normalizedDomain = eventDomain.toLowerCase();

  for (const skill of userSkills) {
    const skillLower = skill.toLowerCase();
    const tagMatch = normalizedTags.some(
      (tag) => tag.includes(skillLower) || skillLower.includes(tag)
    );
    if (tagMatch) {
      score += 3;
      reasons.push(`Skill match: ${skill}`);
    }
    if (normalizedDomain.includes(skillLower) || skillLower.includes(normalizedDomain)) {
      score += 2;
      reasons.push(`Domain match: ${skill}`);
    }
  }

  for (const interest of userInterests) {
    const interestLower = interest.toLowerCase();
    const tagMatch = normalizedTags.some(
      (tag) => tag.includes(interestLower) || interestLower.includes(tag)
    );
    if (tagMatch) {
      score += 2;
      reasons.push(`Interest match: ${interest}`);
    }
    if (normalizedDomain.includes(interestLower)) {
      score += 1;
      reasons.push(`Domain interest: ${interest}`);
    }
  }

  return { score, reasons: [...new Set(reasons)] };
};

export const getRecommendations = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw new AppError('Not authorized', 401);

  const { limit = '10' } = req.query;
  const limitNum = Math.min(50, Math.max(1, parseInt(limit as string, 10)));

  const user = await User.findById(req.user._id);
  if (!user) throw new AppError('User not found', 404);

  const events = await Event.find({
    registrationDeadline: { $gte: new Date() },
  });

  const scored: ScoredEvent[] = events
    .map((event) => {
      const { score, reasons } = calculateMatchScore(
        event.tags,
        event.domain,
        user.skills,
        user.interests
      );
      return { event, score, matchReasons: reasons };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limitNum);

  if (scored.length === 0) {
    const fallback = await Event.find({ registrationDeadline: { $gte: new Date() } })
      .sort({ startDate: 1 })
      .limit(limitNum);

    res.json({
      recommendations: fallback.map((event) => ({
        event,
        score: 0,
        matchReasons: ['Popular upcoming event'],
      })),
      message: 'No skill matches found; showing upcoming events',
    });
    return;
  }

  res.json({ recommendations: scored });
});

export const updateProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw new AppError('Not authorized', 401);

  const { skills, interests } = req.body;
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { ...(skills && { skills }), ...(interests && { interests }) },
    { new: true, runValidators: true }
  ).select('-password');

  res.json(user);
});
