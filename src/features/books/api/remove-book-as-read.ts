import { api } from '@/shared/api/client'
import {
  type RemoveBookAsReadInput,
  removeBookAsReadInputSchema,
} from '../schemas/remove-as-read-schema'

export async function removeBookAsRead(input: RemoveBookAsReadInput) {
  const parsed = removeBookAsReadInputSchema.parse(input)
  await api.delete<void>(`/reads/${parsed.bookId}`)
}
