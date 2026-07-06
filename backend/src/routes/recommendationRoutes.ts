import { Router } from 'express';
import { getRecommendations, updateProfile } from '../controllers/recommendationController';
import { auth } from '../middleware/auth';

const router = Router();

router.use(auth);

router.get('/', getRecommendations);
router.put('/profile', updateProfile);

export default router;
