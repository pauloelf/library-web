import { Badge } from '@/shared/ui/badge'
import { CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import type { Me } from '../schemas/me-schema'

type HeaderAccountProps = {
  user: Me
}

export function HeaderAccount({ user }: HeaderAccountProps) {
  return (
    <CardHeader>
      <div className="flex max-sm:flex-col sm:items-start gap-4">
        <div className="flex justify-center items-center bg-primary/10 rounded-sm w-16 h-16">
          {user.role === 'AUTHOR' ? (
            <i className="pi-pen-to-square text-primary text-3xl pi" />
          ) : (
            <i className="text-primary text-3xl pi pi-user" />
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <CardTitle className="font-serif text-2xl">{user.name}</CardTitle>
            <Badge variant={user.role === 'AUTHOR' ? 'default' : 'secondary'}>
              {user.role === 'AUTHOR' ? 'Author' : 'Reader'}
            </Badge>
          </div>
          <CardDescription className="mt-1">{user.email}</CardDescription>
          <div className="flex items-center gap-1 mt-2 text-muted-foreground text-sm">
            <i className="text-base pi pi-calendar" />
            <span>
              Entrou em{' '}
              {new Date(user.createdAt || '').toLocaleDateString('pt-BR', {
                month: 'short',
                year: 'numeric',
              })}
            </span>
          </div>
        </div>
      </div>
    </CardHeader>
  )
}
