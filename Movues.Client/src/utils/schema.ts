import * as z from 'zod';

export const searchSchema = z.object({
	page: z.number().min(1).default(1),
	order: z.enum(['popularity', 'release_date']).default('release_date'),
	popularity: z.number().min(0).default(5),
	age: z.number().min(0).default(30),
	genres: z.array(z.number()).default([]),
});

export type ISearchSchema = z.infer<typeof searchSchema>;
