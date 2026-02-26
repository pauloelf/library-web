import { z } from 'zod'

export const addBookInputSchema = z.object({
  title: z.string().min(1, 'O titulo é obrigatório'),
})

export const addBookOutputSchema = z.object({
  id: z.string(),
  title: z.string(),
  authorId: z.string(),
})

export type AddBookInput = z.infer<typeof addBookInputSchema>
export type AddBookOutput = z.infer<typeof addBookOutputSchema>
