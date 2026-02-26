import { z } from 'zod'

export const removeBookFromWishlistInputSchema = z.object({
  bookId: z.string().min(1, 'O id do livro é obrigatório'),
})

export type RemoveBookFromWishlistInput = z.infer<
  typeof removeBookFromWishlistInputSchema
>
