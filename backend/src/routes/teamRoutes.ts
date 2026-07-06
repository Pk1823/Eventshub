import { Router } from 'express';
import {
  createTeam,
  getTeams,
  getTeamById,
  addMember,
  addTask,
  updateTaskStatus,
} from '../controllers/teamController';
import { auth } from '../middleware/auth';

const router = Router();

router.use(auth);

router.get('/', getTeams);
router.post('/', createTeam);
router.get('/:id', getTeamById);
router.post('/:id/members', addMember);
router.post('/:id/tasks', addTask);
router.patch('/:id/tasks/:taskId', updateTaskStatus);

export default router;
