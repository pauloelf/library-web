import { api } from '@/shared/api/client'
import {
  type ListBooksOutput,
  listBooksOutputSchema,
} from '../schemas/list-books-schema'

export async function listBooks(): Promise<ListBooksOutput> {
  const data = await api.get<ListBooksOutput>('/books', { meta: true })
  return listBooksOutputSchema.parse(data)
}

export async function listMyBooks() {
  const data = await api.get<ListBooksOutput>('/books/mine', { meta: true })
  return listBooksOutputSchema.parse(data)
}
