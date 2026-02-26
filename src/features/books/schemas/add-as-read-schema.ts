import { z } from 'zod'
import type { AppError } from '@/shared/api/errors'
import { bookSchema } from '@/shared/schemas/book-schema'

export const addBookAsReadInputSchema = z.object({
  bookId: z.string().min(1, 'O id do livro é obrigatório'),
})

export const addBookAsReadOutputSchema = z.object({
  data: z.array(bookSchema),
  meta: z.object({}).optional(),
  error: z.any() as z.ZodType<AppError>,
})

export type AddBookAsReadInput = z.infer<typeof addBookAsReadInputSchema>
export type AddBookAsReadOutput = z.infer<typeof addBookAsReadOutputSchema>
