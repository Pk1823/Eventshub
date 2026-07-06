import { Router } from 'express';
import {
  gmailConnect,
  gmailSync,
  calendarConnect,
  calendarSync,
  discordConnect,
  discordWebhook,
  getIntegrationStatus,
} from '../controllers/integrationController';
import { auth } from '../middleware/auth';

const router = Router();

router.use(auth);

router.get('/status', getIntegrationStatus);
router.post('/gmail/connect', gmailConnect);
router.post('/gmail/sync', gmailSync);
router.post('/calendar/connect', calendarConnect);
router.post('/calendar/sync', calendarSync);
router.post('/discord/connect', discordConnect);
router.post('/discord/webhook', discordWebhook);

export default router;
