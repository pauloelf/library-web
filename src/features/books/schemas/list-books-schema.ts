import { z } from 'zod'
import type { AppError } from '@/shared/api/errors'
import { bookSchema } from '@/shared/schemas/book-schema'

export const listBooksOutputSchema = z.object({
  data: z.array(bookSchema),
  meta: z.object({
    page: z.number().optional(),
    limit: z.number().optional(),
    total: z.number().optional(),
    totalPages: z.number().optional(),
  }),
  error: z.any() as z.ZodType<AppError>,
})

export type ListBooksOutput = z.infer<typeof listBooksOutputSchema>
