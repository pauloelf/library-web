import { useMutation, useQueryClient } from '@tanstack/react-query'
import { accountKeys } from '@/features/account/hooks/use-me-query'
import type { AppError } from '@/shared/api/errors'
import { toastApiError, toastSuccess } from '@/shared/lib/toast'
import { register } from '../api/register'
import { setToken } from '../api/token-storage'

export function useRegister() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: register,
    onSuccess: async ({ token }) => {
      if (token) {
        setToken(token)
        await queryClient.invalidateQueries({ queryKey: accountKeys.me() })
      }
      toastSuccess('Conta criada com sucesso!')
    },
    onError: (err: AppError) =>
      toastApiError(err, 'Não foi possível criar a conta'),
  })
}
