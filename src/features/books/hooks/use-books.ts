import { useQuery } from '@tanstack/react-query'
import { listBooks, listMyBooks } from '../api/list-books'

export const booksKeys = {
  books: () => ['books'] as const,
  myBooks: (authorId: string) => ['my-books', authorId] as const,
}

export function useListBooks() {
  return useQuery({
    queryKey: booksKeys.books(),
    queryFn: listBooks,
  })
}

export function useListMyBooks(authorId: string) {
  return useQuery({
    queryFn: listMyBooks,
    queryKey: booksKeys.myBooks(authorId),
  })
}
