import { z } from 'zod'
import { bookSchema } from '@/shared/schemas/book-schema'

export const listWishlistOutputSchema = z.array(bookSchema)

export type ListWishlistOutput = z.infer<typeof listWishlistOutputSchema>
