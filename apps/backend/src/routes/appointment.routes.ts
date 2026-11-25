import { Router } from 'express';
import { AppointmentController } from '../controllers/appointment.controller';
import { authenticate, requireRole } from '../middlewares/auth';

const router = Router();

router.use(authenticate);

router.post('/book', requireRole('patient'), AppointmentController.bookAppointment);
router.get('/patient', requireRole('patient'), AppointmentController.getPatientAppointments);
router.get('/doctor', requireRole('doctor'), AppointmentController.getDoctorAppointments);
router.put('/:id/accept', requireRole('doctor'), AppointmentController.acceptAppointment);
router.put('/:id/reject', requireRole('doctor'), AppointmentController.rejectAppointment);
router.put('/:id/cancel', AppointmentController.cancelAppointment);
router.post('/:id/consultation', requireRole('doctor'), AppointmentController.addConsultationNotes);

export default router;
