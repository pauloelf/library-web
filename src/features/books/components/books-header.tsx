import { useNavigate, useSearch } from '@tanstack/react-router'
import { useState } from 'react'
import type { Me } from '@/features/account/schemas/me-schema'
import { Input } from '@/shared/ui/input'
import { DialogAddBook } from './dialog-add-book'

type BooksHeaderProps = {
  user?: Me
  booksTotal: number
  setIsDialogOpen: (value: boolean) => void
  isDialogOpen: boolean
}

export function BooksHeader({
  user,
  booksTotal,
  isDialogOpen,
  setIsDialogOpen,
}: BooksHeaderProps) {
  const { search } = useSearch({ from: '/_authenticated/books/' })
  const [searchQuery, setSearchQuery] = useState<string | undefined>(search)
  const navigate = useNavigate()

  function onChangeSearchInputValue(value: string) {
    navigate({ to: '/books', search: { search: value } })
    setSearchQuery(value)
  }

  return (
    <header className="mb-8">
      <div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-4 mx-auto px-4 container">
        <div>
          <h1 className="font-bold text-foreground text-3xl">Biblioteca</h1>
          <p className="text-muted-foreground">
            {booksTotal}{' '}
            {booksTotal === 1 ? 'livro disponível' : 'livros disponíveis'}
          </p>
        </div>

        <div className="flex gap-3">
          <div className="relative">
            <i className="top-1/2 left-3 absolute text-muted-foreground text-base -translate-y-1/2 pi pi-search" />
            <Input
              className="pl-9 w-full sm:w-64"
              onChange={(e) => onChangeSearchInputValue(e.target.value)}
              placeholder="Buscar livros ou escritores..."
              type="search"
              value={searchQuery}
            />
          </div>

          {user?.role === 'AUTHOR' && (
            <DialogAddBook
              authorId={user.id}
              isDialogOpen={isDialogOpen}
              setIsDialogOpen={setIsDialogOpen}
            />
          )}
        </div>
      </div>
    </header>
  )
}
