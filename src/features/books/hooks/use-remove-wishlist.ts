import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { AppError } from '@/shared/api/errors'
import { toastApiError, toastSuccess } from '@/shared/lib/toast'
import { removeBookFromWishlist } from '../api/remove-book-from-wishlist'
import { wishlistKeys } from './use-wishlist'

export function useRemoveBookFromWishlist(authorId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: removeBookFromWishlist,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: wishlistKeys.wishlist(authorId),
      })
      toastSuccess('Livro removido da wishlist com sucesso!')
    },
    onError: (err: AppError) =>
      toastApiError(err, 'Não foi possível remover o livro da wishlist!'),
  })
}
