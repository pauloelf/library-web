import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { AppError } from '@/shared/api/errors'
import { toastApiError, toastSuccess } from '@/shared/lib/toast'
import { removeBookAsRead } from '../api/remove-book-as-read'
import { readsKeys } from './use-reads'

export function useRemoveBookAsRead(authorId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: removeBookAsRead,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: readsKeys.reads(authorId),
      })
      toastSuccess('Livro removido de lidos com sucesso!')
    },
    onError: (err: AppError) =>
      toastApiError(err, 'Não foi possível remover o livro de lidos!'),
  })
}
