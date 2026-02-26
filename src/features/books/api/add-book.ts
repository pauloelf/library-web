import { api } from '@/shared/api/client'
import {
  type AddBookInput,
  type AddBookOutput,
  addBookInputSchema,
  addBookOutputSchema,
} from '../schemas/add-book-schema'

export async function addBook(input: AddBookInput) {
  const parsed = addBookInputSchema.parse(input)
  const data = await api.post<AddBookOutput>('/books', parsed, { meta: true })
  return addBookOutputSchema.parse(data)
}
