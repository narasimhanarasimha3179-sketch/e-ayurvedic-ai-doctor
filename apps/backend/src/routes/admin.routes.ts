import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { authenticate, requireRole } from '../middlewares/auth';

const router = Router();

router.use(authenticate, requireRole('admin'));

router.get('/dashboard', AdminController.getDashboardMetrics);
router.get('/doctors/pending', AdminController.listPendingDoctors);
router.put('/doctors/:id/verify', AdminController.verifyDoctor);
router.get('/users', AdminController.listUsers);
router.put('/users/:id/status', AdminController.updateUserStatus);
router.get('/audit-logs', AdminController.getAuditLogs);

export default router;
