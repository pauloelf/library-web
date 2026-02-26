import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { AppError } from '@/shared/api/errors'
import { toastApiError, toastSuccess } from '@/shared/lib/toast'
import { addBookToWishlist } from '../api/add-book-to-wishlist'
import { wishlistKeys } from './use-wishlist'

export function useAddBookToWishlist(authorId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addBookToWishlist,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: wishlistKeys.wishlist(authorId),
      })
      toastSuccess('Livro adicionado na wishlist com sucesso!')
    },
    onError: (err: AppError) =>
      toastApiError(err, 'Não foi possível adicionar o livro na wishlist!'),
  })
}
