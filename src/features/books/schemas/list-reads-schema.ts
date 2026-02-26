import { z } from 'zod'
import { bookSchema } from '@/shared/schemas/book-schema'

export const listReadsOutputSchema = z.array(bookSchema)

export type ListReadsOutput = z.infer<typeof listReadsOutputSchema>
