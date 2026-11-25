import { Router } from 'express';
import { VideoController } from '../controllers/video.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();

router.use(authenticate);

router.get('/session/:appointmentId', VideoController.getSession);
router.post('/session/:appointmentId/join', VideoController.joinSession);
router.post('/session/:appointmentId/end', VideoController.endSession);

export default router;
