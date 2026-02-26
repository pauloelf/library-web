import type { RoleSchema } from '@/features/account/schemas/role-schema'
import { Button } from '../ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '../ui/empty'

type EmptyBooksProps = {
  search?: boolean
  userRole: RoleSchema
  setIsDialogOpen: (value: boolean) => void
}

export function EmptyBooks({
  userRole,
  search,
  setIsDialogOpen,
}: EmptyBooksProps) {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <i className="text-base pi pi-book" />
        </EmptyMedia>
        <EmptyTitle>
          {search ? 'Nenhum livro encontrado' : 'Nenhum livro aqui'}
        </EmptyTitle>
        <EmptyDescription>
          {search
            ? 'Tente uma pesquisa diferente'
            : userRole === 'AUTHOR'
              ? 'Seja o primeiro a publicar um livro'
              : 'Volte mais tarde para conferir novos livros'}
        </EmptyDescription>
      </EmptyHeader>
      {userRole === 'AUTHOR' && (
        <EmptyContent>
          <Button
            onClick={() => setIsDialogOpen(true)}
            size="sm"
            variant="default"
          >
            Adicione um livro
          </Button>
        </EmptyContent>
      )}
    </Empty>
  )
}
