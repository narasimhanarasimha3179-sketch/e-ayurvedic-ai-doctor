import { z } from 'zod';

export const bookAppointmentSchema = z.object({
  doctorId: z.string().min(1, 'Doctor ID is required'),
  appointmentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
  timeSlot: z.object({
    startTime: z.string().regex(/^\d{2}:\d{2}$/, 'Format HH:mm required'),
    endTime: z.string().regex(/^\d{2}:\d{2}$/, 'Format HH:mm required'),
  }),
  reasonForVisit: z.string().min(5, 'Reason must be at least 5 characters'),
  consultationType: z.enum(['video', 'in_person']).default('video'),
});

export const updateAppointmentStatusSchema = z.object({
  status: z.enum(['confirmed', 'rejected', 'cancelled', 'completed', 'rescheduled']),
  reason: z.string().optional(),
});
