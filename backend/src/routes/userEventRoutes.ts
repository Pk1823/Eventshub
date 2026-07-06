import { Router } from 'express';
import {
  getUserEvents,
  trackEvent,
  updateStage,
  getUserEventById,
  untrackEvent,
} from '../controllers/userEventController';
import { auth } from '../middleware/auth';

const router = Router();

router.use(auth);

router.get('/', getUserEvents);
router.post('/track', trackEvent);
router.get('/:id', getUserEventById);
router.patch('/:id/stage', updateStage);
router.delete('/:id', untrackEvent);

export default router;
