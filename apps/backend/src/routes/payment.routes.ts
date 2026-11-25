import { Router } from 'express';
import { PaymentController } from '../controllers/payment.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();

router.use(authenticate);

router.post('/order', PaymentController.createOrder);
router.post('/verify', PaymentController.verifyPayment);

export default router;
