import { useSearch } from '@tanstack/react-router'
import type { Me } from '@/features/account/schemas/me-schema'
import { EmptyBooks } from '@/shared/common/empty-books'
import type { Book } from '@/shared/schemas/book-schema'
import { useListAsRead } from '../hooks/use-reads'
import { useListWishlist } from '../hooks/use-wishlist'
import { BookCard } from './book-card'
import { BooksCardSkeleton } from './books-card.skeleton'

type BooksHeaderProps = {
  user: Me
  books?: Book[]
  setIsDialogOpen: (value: boolean) => void
  isLoading: boolean
}

export function BooksList({
  user,
  books,
  setIsDialogOpen,
  isLoading,
}: BooksHeaderProps) {
  const { search } = useSearch({ from: '/_authenticated/books/' })
  const { data: wishlist } = useListWishlist(user?.id)
  const { data: reads } = useListAsRead(user?.id)

  if (isLoading) return <BooksCardSkeleton user={user} />

  const filteredBooks = books?.filter(
    (book) =>
      book.title.toLowerCase().includes(search?.toLocaleLowerCase() || '') ||
      book.author?.name.toLowerCase().includes(search?.toLowerCase() || ''),
  )

  if (!filteredBooks || filteredBooks.length === 0) {
    return (
      <EmptyBooks
        search={!!search}
        setIsDialogOpen={setIsDialogOpen}
        userRole={user?.role || 'USER'}
      />
    )
  }

  return (
    <section className="flex flex-col mx-auto px-4 py-8 container">
      <div className="gap-6 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredBooks.map((book) => {
          return (
            <BookCard
              actionsList={['inWishlist', 'isRead']}
              book={book}
              inWishlist={!!wishlist?.filter((b) => b.id === book.id).length}
              isRead={!!reads?.filter((b) => b.id === book.id).length}
              key={book.id}
              user={user}
            />
          )
        })}
      </div>
    </section>
  )
}
