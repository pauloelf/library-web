import { Link, useNavigate } from '@tanstack/react-router'
import { LogOut } from 'lucide-react'
import { useMeQuery } from '@/features/account/hooks/use-me-query'
import { useLogout } from '@/features/auth/hooks/use-logout'
import { Button } from '@/shared/ui/button'
import { HeaderLoggedSkeleton } from './header-logged.skeleton'

export function HeaderLogged() {
  const { data: user, isLoading } = useMeQuery()
  const navigate = useNavigate()
  const logout = useLogout()

  async function handleLogout() {
    logout()
    navigate({ to: '/' })
  }

  if (isLoading) return <HeaderLoggedSkeleton />
  if (!user) return
  return (
    <header className="top-0 z-50 sticky bg-card/95 supports-backdrop-filter:bg-card/60 backdrop-blur border-border border-b w-full h-16">
      <div className="flex justify-between items-center mx-auto px-4 h-16 container">
        <div />

        <nav className="flex items-center gap-4">
          <Link tabIndex={-1} to="/books">
            <Button variant="ghost">Livros</Button>
          </Link>
          <Link tabIndex={-1} to="/account">
            <Button variant="secondary">
              <i className="text-base pi pi-user" />
              {user.name}
            </Button>
          </Link>
          <Button onClick={handleLogout} variant="destructive">
            <LogOut className="mr-2 w-4 h-4" />
            Sair
          </Button>
        </nav>
      </div>
    </header>
  )
}
