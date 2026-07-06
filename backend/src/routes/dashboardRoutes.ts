import { Router } from 'express';
import { getDashboardSummary } from '../controllers/dashboardController';
import { auth } from '../middleware/auth';

const router = Router();

router.use(auth);
router.get('/summary', getDashboardSummary);

export default router;
