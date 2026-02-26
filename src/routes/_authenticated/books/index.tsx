import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { BooksPage } from '@/features/books/books-page'

const searchSchema = z.object({
  search: z.string().optional(),
})

type SearchSchema = z.infer<typeof searchSchema>

export const Route = createFileRoute('/_authenticated/books/')({
  component: RouteComponent,
  validateSearch: (search: SearchSchema) => z.parse(searchSchema, search),
})

function RouteComponent() {
  return <BooksPage />
}
