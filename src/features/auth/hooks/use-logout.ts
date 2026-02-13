import { useQueryClient } from '@tanstack/react-query'
import { clearToken } from '../api/token-storage'

export function useLogout() {
  const queryClient = useQueryClient()

  return () => {
    clearToken()
    queryClient.clear()
  }
}
