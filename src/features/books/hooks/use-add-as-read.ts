import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { AppError } from '@/shared/api/errors'
import { toastApiError, toastSuccess } from '@/shared/lib/toast'
import { addBookAsRead } from '../api/add-book-as-read'
import { readsKeys } from './use-reads'

export function useAddBookAsRead(authorId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addBookAsRead,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: readsKeys.reads(authorId),
      })
      toastSuccess('Livro adicionado aos lidos com sucesso!')
    },
    onError: (err: AppError) =>
      toastApiError(err, 'Não foi possível adicionar o livro aos lidos!'),
  })
}
