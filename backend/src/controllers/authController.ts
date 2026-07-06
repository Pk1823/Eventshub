import { Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { AuthRequest } from '../middleware/auth';
import { AppError, asyncHandler } from '../middleware/errorHandler';
import { ensureSampleUserEvents, seedSampleUserEvents } from '../lib/seedDemoUser';

const generateToken = (id: string): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new AppError('JWT secret not configured', 500);
  return jwt.sign({ id }, secret, { expiresIn: '30d' });
};

export const register = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { name, email, password, skills, interests, avatar } = req.body;

  if (!name || !email || !password) {
    throw new AppError('Name, email, and password are required', 400);
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new AppError('User already exists with this email', 409);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    skills: skills || [],
    interests: interests || [],
    avatar: avatar || '',
  });

  const { seedSample } = req.body;
  if (seedSample !== false) {
    await seedSampleUserEvents(user._id.toString());
  }

  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    skills: user.skills,
    interests: user.interests,
    avatar: user.avatar,
    token: generateToken(user._id.toString()),
  });
});

export const login = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new AppError('Email and password are required', 400);
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError('Invalid credentials', 401);
  }

  await ensureSampleUserEvents(user._id.toString());

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    skills: user.skills,
    interests: user.interests,
    avatar: user.avatar,
    token: generateToken(user._id.toString()),
  });
});

export const getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) {
    throw new AppError('Not authorized', 401);
  }
  res.json(req.user);
});
