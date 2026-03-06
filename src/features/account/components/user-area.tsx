import { Link } from '@tanstack/react-router'
import { useEffect } from 'react'
import { BookCard } from '@/features/books/components/book-card'
import { useListAsRead } from '@/features/books/hooks/use-reads'
import { useListWishlist } from '@/features/books/hooks/use-wishlist'
import { Button } from '@/shared/ui/button'
import { Card, CardContent } from '@/shared/ui/card'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/shared/ui/empty'
import {
  Tabs,
  TabsContent,
  TabsContents,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs'
import type { Me } from '../schemas/me-schema'

type UserAreaProps = {
  setReadBooksTotal: (value: number) => void
  setWishlistBooksTotal: (value: number) => void
  user: Me
}

export function UserArea({
  user,
  setReadBooksTotal,
  setWishlistBooksTotal,
}: UserAreaProps) {
  const { data: wishlistBooks } = useListWishlist(user?.id || '')
  const { data: readBooks } = useListAsRead(user?.id || '')

  // biome-ignore lint/correctness/useExhaustiveDependencies: explanation
  useEffect(() => {
    setReadBooksTotal(readBooks?.length || 0)
    setWishlistBooksTotal(wishlistBooks?.length || 0)
  }, [readBooks?.length, wishlistBooks?.length])

  return (
    <Tabs className="w-full" defaultValue="read">
      <TabsList className="mb-4">
        <TabsTrigger className="gap-2" value="read">
          <i className="text-base pi pi-check" />
          Lidos ({readBooks?.length})
        </TabsTrigger>
        <TabsTrigger className="gap-2" value="wishlist">
          <i className="text-base pi pi-heart" />
          Wishlist ({wishlistBooks?.length})
        </TabsTrigger>
      </TabsList>

      <TabsContents>
        <TabsContent value="read">
          {readBooks?.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col justify-center items-center py-12 text-center">
                <Empty>
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <i className="text-base pi pi-check" />
                    </EmptyMedia>
                    <EmptyTitle>Nenhum livro lido aqui</EmptyTitle>
                    <EmptyDescription>
                      Comece a explorar e marcar livros como lido!
                    </EmptyDescription>
                  </EmptyHeader>

                  <EmptyContent>
                    <Link tabIndex={-1} to="/books">
                      <Button size="sm">Explore a biblioteca</Button>
                    </Link>
                  </EmptyContent>
                </Empty>
              </CardContent>
            </Card>
          ) : (
            <div className="gap-6 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {readBooks?.map((book) => {
                return (
                  <BookCard
                    actionsList={['isRead']}
                    book={book}
                    inWishlist={
                      !!wishlistBooks?.filter((b) => b.id === book.id).length
                    }
                    isRead={!!readBooks?.filter((b) => b.id === book.id).length}
                    key={`${book.id}-isRead`}
                    size="short"
                    user={user}
                  />
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="wishlist">
          {wishlistBooks?.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col justify-center items-center py-12 text-center">
                <Empty>
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <i className="text-base pi pi-heart" />
                    </EmptyMedia>
                    <EmptyTitle>Nenhum livro adicionado a wishlist</EmptyTitle>
                    <EmptyDescription>
                      Explore e Adicione os livros que deseja ler depois!
                    </EmptyDescription>
                  </EmptyHeader>

                  <EmptyContent>
                    <Link tabIndex={-1} to="/books">
                      <Button size="sm">Explore a biblioteca</Button>
                    </Link>
                  </EmptyContent>
                </Empty>
              </CardContent>
            </Card>
          ) : (
            <div className="gap-6 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {wishlistBooks?.map((book) => {
                return (
                  <BookCard
                    actionsList={['inWishlist']}
                    book={book}
                    inWishlist={
                      !!wishlistBooks?.filter((b) => b.id === book.id).length
                    }
                    isRead={!!readBooks?.filter((b) => b.id === book.id).length}
                    key={`${book.id}-inWishlist`}
                    size="short"
                    user={user}
                  />
                )
              })}
            </div>
          )}
        </TabsContent>
      </TabsContents>
    </Tabs>
  )
}
