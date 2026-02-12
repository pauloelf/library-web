import { useMutation, useQueryClient } from '@tanstack/react-query'
import { accountKeys } from '@/features/account/hooks/use-me-query'
import type { AppError } from '@/shared/api/errors'
import { toastApiError, toastSuccess } from '@/shared/lib/toast'
import { login } from '../api/login'
import { setToken } from '../api/token-storage'

export function useLogin() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: login,
    onSuccess: async ({ token }) => {
      setToken(token)
      await queryClient.invalidateQueries({ queryKey: accountKeys.me() })
      toastSuccess('Login feito com sucesso!')
    },
    onError: (err: AppError) =>
      toastApiError(err, 'Não foi possível fazer login'),
  })
}
