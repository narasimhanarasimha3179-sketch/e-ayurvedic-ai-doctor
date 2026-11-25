import { Router } from 'express';
import { FeedbackController } from '../controllers/feedback.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();

router.use(authenticate);

router.post('/', FeedbackController.submitFeedback);
router.post('/complaints', FeedbackController.fileComplaint);
router.get('/notifications', FeedbackController.getMyNotifications);
router.put('/notifications/:id/read', FeedbackController.markNotificationRead);

export default router;
