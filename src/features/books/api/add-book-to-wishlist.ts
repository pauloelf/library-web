import { api } from '@/shared/api/client'
import {
  type AddBookToWishlistInput,
  type AddBookToWishlistOutput,
  addBookToWishlistInputSchema,
  addBookToWishlistOutputSchema,
} from '../schemas/add-wishlist-schema'

export async function addBookToWishlist(input: AddBookToWishlistInput) {
  const parsed = addBookToWishlistInputSchema.parse(input)
  const data = await api.post<AddBookToWishlistOutput>(
    `/wishlist/${parsed.bookId}`,
    {},
    { meta: true },
  )
  return addBookToWishlistOutputSchema.parse(data)
}
