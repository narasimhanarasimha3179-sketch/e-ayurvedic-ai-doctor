import { z } from 'zod';

export const symptomCheckSchema = z.object({
  symptoms: z
    .array(
      z.object({
        symptomName: z.string().min(2, 'Symptom name is required'),
        severity: z.enum(['mild', 'moderate', 'severe']),
        duration: z.string().min(1, 'Duration is required'),
        notes: z.string().optional(),
      })
    )
    .min(1, 'Please enter at least one symptom'),
  associatedFactors: z.array(z.string()).optional(),
});
