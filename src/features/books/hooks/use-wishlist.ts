import { useQuery } from '@tanstack/react-query'
import { listWishlist } from '../api/list-wishlist'

export const wishlistKeys = {
  wishlist: (authorId: string) => ['wishlist', authorId] as const,
}

export function useListWishlist(authorId: string) {
  return useQuery({
    queryKey: wishlistKeys.wishlist(authorId),
    queryFn: listWishlist,
  })
}
