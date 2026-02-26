import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { AppError } from '@/shared/api/errors'
import { toastApiError, toastSuccess } from '@/shared/lib/toast'
import { addBook } from '../api/add-book'
import { booksKeys } from './use-books'

export function useAddBook() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addBook,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: booksKeys.books(),
      })
      toastSuccess('Livro publicado com sucesso!')
    },
    onError: (err: AppError) =>
      toastApiError(err, 'Não foi possível publicar o livro'),
  })
}
