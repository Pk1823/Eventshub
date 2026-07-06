import { Response } from 'express';
import Team from '../models/Team';
import { AuthRequest } from '../middleware/auth';
import { AppError, asyncHandler } from '../middleware/errorHandler';

export const createTeam = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw new AppError('Not authorized', 401);

  const { eventId, name, members } = req.body;
  if (!eventId || !name) throw new AppError('eventId and name are required', 400);

  const teamMembers = members || [
    { userId: req.user._id, role: 'leader', joinedAt: new Date() },
  ];

  const team = await Team.create({ eventId, name, members: teamMembers });
  res.status(201).json(team);
});

export const getTeams = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { eventId } = req.query;
  const filter = eventId ? { eventId } : {};
  const teams = await Team.find(filter).populate('members.userId', 'name email avatar');
  res.json(teams);
});

export const getTeamById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const team = await Team.findById(req.params.id).populate(
    'members.userId',
    'name email avatar'
  );
  if (!team) throw new AppError('Team not found', 404);
  res.json(team);
});

export const addMember = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { userId, role } = req.body;
  if (!userId) throw new AppError('userId is required', 400);

  const team = await Team.findById(req.params.id);
  if (!team) throw new AppError('Team not found', 404);

  const alreadyMember = team.members.some((m) => m.userId.toString() === userId);
  if (alreadyMember) throw new AppError('User is already a team member', 409);

  team.members.push({ userId, role: role || 'member', joinedAt: new Date() });
  await team.save();
  res.json(team);
});

export const addTask = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { title, description, assignedTo, dueDate } = req.body;
  if (!title) throw new AppError('title is required', 400);

  const team = await Team.findById(req.params.id);
  if (!team) throw new AppError('Team not found', 404);

  team.tasks.push({
    title,
    description: description || '',
    assignedTo,
    status: 'todo',
    dueDate,
    createdAt: new Date(),
  });

  await team.save();
  res.status(201).json(team);
});

export const updateTaskStatus = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { status } = req.body;
  const validStatuses = ['todo', 'in_progress', 'done'];
  if (!status || !validStatuses.includes(status)) {
    throw new AppError(`Invalid status. Must be one of: ${validStatuses.join(', ')}`, 400);
  }

  const team = await Team.findById(req.params.id);
  if (!team) throw new AppError('Team not found', 404);

  const task = team.tasks.find((t) => t._id?.toString() === req.params.taskId);
  if (!task) throw new AppError('Task not found', 404);

  task.status = status;
  await team.save();
  res.json(team);
});
