import { Router } from 'express';
import { DoctorController } from '../controllers/doctor.controller';
import { authenticate, requireRole } from '../middlewares/auth';

const router = Router();

// Public doctor search & directory
router.get('/', DoctorController.listDoctors);
router.get('/profile/me', authenticate, requireRole('doctor'), DoctorController.getMyDoctorProfile);
router.put('/profile/me', authenticate, requireRole('doctor'), DoctorController.updateMyDoctorProfile);
router.put('/availability/me', authenticate, requireRole('doctor'), DoctorController.updateAvailability);
router.get('/:id', DoctorController.getDoctorById);

export default router;
