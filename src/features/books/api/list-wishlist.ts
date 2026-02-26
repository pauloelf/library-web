import { api } from '@/shared/api/client'
import {
  type ListWishlistOutput,
  listWishlistOutputSchema,
} from '../schemas/list-wishlist-schema'

export async function listWishlist(): Promise<ListWishlistOutput> {
  const data = await api.get<ListWishlistOutput>('/wishlist')
  return listWishlistOutputSchema.parse(data)
}
