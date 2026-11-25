import { Router } from 'express';
import { AiController } from '../controllers/ai.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();

// AI Chat is publicly explorative or personalized with auth
router.post('/chat', (req, res, next) => {
  // Optional auth
  if (req.headers.authorization) {
    return authenticate(req as any, res, next);
  }
  next();
}, AiController.chat);

router.get('/history', authenticate, AiController.getChatHistory);
router.post('/symptom-check', (req, res, next) => {
  if (req.headers.authorization) {
    return authenticate(req as any, res, next);
  }
  next();
}, AiController.symptomCheck);

router.post('/plant-identify', AiController.plantIdentify);

export default router;
