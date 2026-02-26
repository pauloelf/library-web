import { z } from 'zod'

export const removeBookAsReadInputSchema = z.object({
  bookId: z.string().min(1, 'O id do livro é obrigatório'),
})

export type RemoveBookAsReadInput = z.infer<typeof removeBookAsReadInputSchema>
