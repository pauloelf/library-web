import { api } from '@/shared/api/client'
import {
  type AddBookAsReadInput,
  type AddBookAsReadOutput,
  addBookAsReadInputSchema,
  addBookAsReadOutputSchema,
} from '../schemas/add-as-read-schema'

export async function addBookAsRead(input: AddBookAsReadInput) {
  const parsed = addBookAsReadInputSchema.parse(input)
  const data = await api.post<AddBookAsReadOutput>(
    `/reads/${parsed.bookId}`,
    {},
    { meta: true },
  )
  return addBookAsReadOutputSchema.parse(data)
}
