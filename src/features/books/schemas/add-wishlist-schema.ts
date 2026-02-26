import { z } from 'zod'
import type { AppError } from '@/shared/api/errors'
import { bookSchema } from '@/shared/schemas/book-schema'

export const addBookToWishlistInputSchema = z.object({
  bookId: z.string().min(1, 'O id do livro é obrigatório'),
})

export const addBookToWishlistOutputSchema = z.object({
  data: z.array(bookSchema),
  meta: z.object({}).optional(),
  error: z.any() as z.ZodType<AppError>,
})

export type AddBookToWishlistInput = z.infer<
  typeof addBookToWishlistInputSchema
>
export type AddBookToWishlistOutput = z.infer<
  typeof addBookToWishlistOutputSchema
>
