import { z } from 'zod'
import { authorSchema } from './account-schema'

export type Actions = 'isRead' | 'inWishlist'

export const bookSchema = z.object({
  id: z.string(),
  title: z.string(),
  authorId: z.string(),
  createdAt: z.string(),
  author: authorSchema.optional(),
})

export type Book = z.infer<typeof bookSchema>
