import { z } from 'zod';

export const createConsultationNoteSchema = z.object({
  appointmentId: z.string().min(1, 'Appointment ID is required'),
  symptomsReported: z.array(z.string()).min(1, 'At least one symptom reported is required'),
  clinicalDiagnosis: z.string().min(3, 'Clinical diagnosis is required'),
  ayurvedicNidana: z.object({
    doshaInvolvement: z.array(z.string()).min(1, 'At least one dosha must be specified'),
    dushya: z.string().optional(),
    agniStatus: z.string().optional(),
  }),
  treatmentPlan: z.string().min(10, 'Treatment plan is required'),
  ayurvedicPrescriptions: z
    .array(
      z.object({
        medicineName: z.string().min(2, 'Medicine name is required'),
        dosage: z.string().min(1, 'Dosage is required'),
        formulation: z.string().min(1, 'Formulation is required'),
        timing: z.string().min(1, 'Timing is required'),
        anupana: z.string().min(1, 'Anupana is required'),
        durationDays: z.number().int().min(1),
        instructions: z.string().optional(),
      })
    )
    .default([]),
  dietaryAdvice: z.array(z.string()).default([]),
  lifestyleAdvice: z.array(z.string()).default([]),
  followUpDate: z.string().optional(),
});
