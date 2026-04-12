import * as z from 'zod';

export const searchSchema = z.object({
	page: z.number().min(1).catch(1),
});
