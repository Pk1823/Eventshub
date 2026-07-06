import { Router } from 'express';
import {
  getEvents,
  getEventById,
  getParticipantsCount,
  createEvent,
  updateEvent,
  deleteEvent,
} from '../controllers/eventController';
import { auth } from '../middleware/auth';

const router = Router();

router.get('/', getEvents);
router.get('/:id/participants-count', getParticipantsCount);
router.get('/:id', getEventById);
router.post('/', auth, createEvent);
router.put('/:id', auth, updateEvent);
router.delete('/:id', auth, deleteEvent);

export default router;
