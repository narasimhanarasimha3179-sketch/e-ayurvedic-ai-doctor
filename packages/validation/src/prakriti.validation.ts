import { z } from 'zod';

export const prakritiSubmissionSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1),
        selectedOption: z.string().min(1),
        doshaImpact: z.enum(['Vata', 'Pitta', 'Kapha']),
      })
    )
    .min(5, 'At least 5 questions must be answered for an accurate assessment'),
});
