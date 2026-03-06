import { Link } from '@tanstack/react-router'
import { useEffect } from 'react'
import { useListMyBooks } from '@/features/books/hooks/use-books'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardHeader } from '@/shared/ui/card'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/shared/ui/empty'

type AuthorAreaProps = {
  authorId: string
  setAuthorBooksTotal: (value: number) => void
}

export function AuthorArea({ authorId, setAuthorBooksTotal }: AuthorAreaProps) {
  const { data: authorBooks } = useListMyBooks(authorId || '')

  // biome-ignore lint/correctness/useExhaustiveDependencies: explanation
  useEffect(() => {
    setAuthorBooksTotal(authorBooks?.data.length || 0)
  }, [authorBooks?.data.length])

  return (
    <div>
      <h2 className="mb-4 font-semibold text-foreground text-xl">
        Meus livros publicados ({authorBooks?.data.length}/10)
      </h2>
      {authorBooks?.data.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col justify-center items-center py-12 text-center">
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <i className="text-base pi pi-book" />
                </EmptyMedia>
                <EmptyTitle>Nenhum livro publicado aqui</EmptyTitle>
                <EmptyDescription>
                  Comece a compartilhar seu trabalho com os leitores!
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
          {authorBooks?.data.map((book) => {
            return (
              <Card
                className="flex flex-col hover:shadow-md h-full transition-shadow"
                key={book.id}
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-center items-center bg-primary/10 rounded-md w-10 h-10">
                    <i className="text-primary text-xl pi pi-book" />
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <h3 className="mb-2 font-semibold text-foreground text-lg line-clamp-2">
                    {book.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Publicado em {new Date(book.createdAt).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
