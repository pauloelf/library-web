import { useQuery } from '@tanstack/react-query'
import { listReads } from '../api/list-reads'

export const readsKeys = {
  reads: (authorId: string) => ['reads', authorId] as const,
}

export function useListAsRead(authorId: string) {
  return useQuery({
    queryKey: readsKeys.reads(authorId),
    queryFn: listReads,
  })
}
