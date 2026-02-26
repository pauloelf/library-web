import { api } from '@/shared/api/client'
import {
  type RemoveBookFromWishlistInput,
  removeBookFromWishlistInputSchema,
} from '../schemas/remove-wishlist-schema'

export async function removeBookFromWishlist(
  input: RemoveBookFromWishlistInput,
) {
  const parsed = removeBookFromWishlistInputSchema.parse(input)
  await api.delete<void>(`/wishlist/${parsed.bookId}`)
}
