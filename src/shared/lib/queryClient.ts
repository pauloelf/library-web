import { QueryClient } from '@tanstack/react-query'
import { toAppError } from '../api/errors'

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: (failureCount, error) => {
          const err = toAppError(error)

          if (err.status === 0) return failureCount < 1
          if (err.status >= 400 && err.status < 500) return false
          return failureCount < 2
        },
        refetchOnWindowFocus: false,
        staleTime: 30_000,
      },
      mutations: {
        retry: false,
      },
    },
  })
}
