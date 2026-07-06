import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

export const gmailConnect = asyncHandler(async (_req: AuthRequest, res: Response) => {
  res.json({
    status: 'stub',
    message: 'Gmail integration endpoint - OAuth flow not yet implemented',
    oauthUrl: 'https://accounts.google.com/o/oauth2/v2/auth?client_id=STUB&scope=gmail.readonly',
  });
});

export const gmailSync = asyncHandler(async (_req: AuthRequest, res: Response) => {
  res.json({
    status: 'stub',
    message: 'Gmail sync stub - would fetch hackathon emails',
    syncedEmails: 0,
  });
});

export const calendarConnect = asyncHandler(async (_req: AuthRequest, res: Response) => {
  res.json({
    status: 'stub',
    message: 'Google Calendar integration endpoint - OAuth flow not yet implemented',
    oauthUrl: 'https://accounts.google.com/o/oauth2/v2/auth?client_id=STUB&scope=calendar',
  });
});

export const calendarSync = asyncHandler(async (_req: AuthRequest, res: Response) => {
  res.json({
    status: 'stub',
    message: 'Calendar sync stub - would import event deadlines',
    syncedEvents: 0,
  });
});

export const discordConnect = asyncHandler(async (_req: AuthRequest, res: Response) => {
  res.json({
    status: 'stub',
    message: 'Discord integration endpoint - bot OAuth not yet implemented',
    inviteUrl: 'https://discord.com/api/oauth2/authorize?client_id=STUB&scope=bot',
  });
});

export const discordWebhook = asyncHandler(async (req: AuthRequest, res: Response) => {
  res.json({
    status: 'stub',
    message: 'Discord webhook stub - received notification payload',
    payload: req.body,
  });
});

export const getIntegrationStatus = asyncHandler(async (_req: AuthRequest, res: Response) => {
  res.json({
    gmail: { connected: false, lastSync: null },
    calendar: { connected: false, lastSync: null },
    discord: { connected: false, lastSync: null },
  });
});
