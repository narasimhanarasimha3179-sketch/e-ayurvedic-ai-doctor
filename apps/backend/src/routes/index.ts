import { Router } from 'express';
import authRoutes from './auth.routes';
import patientRoutes from './patient.routes';
import doctorRoutes from './doctor.routes';
import appointmentRoutes from './appointment.routes';
import prakritiRoutes from './prakriti.routes';
import aiRoutes from './ai.routes';
import catalogRoutes from './catalog.routes';
import adminRoutes from './admin.routes';
import videoRoutes from './video.routes';
import paymentRoutes from './payment.routes';
import feedbackRoutes from './feedback.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/patient', patientRoutes);
router.use('/doctors', doctorRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/prakriti', prakritiRoutes);
router.use('/ai', aiRoutes);
router.use('/catalog', catalogRoutes);
router.use('/admin', adminRoutes);
router.use('/video', videoRoutes);
router.use('/payments', paymentRoutes);
router.use('/feedback', feedbackRoutes);

// System health check
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    system: 'E-Ayurvedic AI Doctor System',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

export default router;
