import { Router } from 'express';
import { PatientController } from '../controllers/patient.controller';
import { authenticate, requireRole } from '../middlewares/auth';

const router = Router();

router.use(authenticate);

router.get('/profile', PatientController.getProfile);
router.put('/profile', PatientController.updateProfile);
router.get('/records', PatientController.getMedicalRecords);
router.post('/records', PatientController.addMedicalRecord);
router.delete('/records/:id', PatientController.deleteMedicalRecord);

export default router;
