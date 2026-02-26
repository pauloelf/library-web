import { useState } from 'react'
import { useMeQuery } from '../account/hooks/use-me-query'
import { BooksHeader } from './components/books-header'
import { BooksList } from './components/books-list'
import { useListBooks } from './hooks/use-books'

export function BooksPage() {
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)
  const { data: user } = useMeQuery()
  const { data, isLoading } = useListBooks()

  if (!user) return
  return (
    <main className="flex flex-col h-full min-h-[calc(100dvh-4rem)]">
      <BooksHeader
        booksTotal={data?.data.length || 0}
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
        user={user}
      />
      <BooksList
        books={data?.data}
        isLoading={isLoading}
        setIsDialogOpen={setIsDialogOpen}
        user={user}
      />
    </main>
  )
}
