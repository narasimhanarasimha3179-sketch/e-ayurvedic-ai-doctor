import { Router } from 'express';
import { PrakritiController } from '../controllers/prakriti.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();

router.get('/questions', PrakritiController.getQuestions);
router.post('/calculate', PrakritiController.calculate);
router.get('/history', authenticate, PrakritiController.getHistory);

export default router;
