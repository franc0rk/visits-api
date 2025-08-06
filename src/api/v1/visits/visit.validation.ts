import { z } from 'zod';
import { dateSchema } from '../../../utils/dateValidator';

export const createVisitSchema = z.object({
  name: z.string().min(1),
  date: dateSchema,
  userId: z.number().int().positive(),
});
