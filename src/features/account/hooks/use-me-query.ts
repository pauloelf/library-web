import { useQuery } from '@tanstack/react-query'
import { getToken } from '@/features/auth/api/token-storage'
import { getMe } from '../api/get-me'

export const accountKeys = {
  me: () => ['me'] as const,
}

export function useMeQuery() {
  const token = getToken()

  return useQuery({
    queryKey: accountKeys.me(),
    queryFn: getMe,
    enabled: Boolean(token),
  })
}
