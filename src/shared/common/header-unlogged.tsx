import { Link } from '@tanstack/react-router'
import { Button } from '@/shared/ui/button'

export function HeaderUnLogged() {
  return (
    <header className="top-0 z-50 sticky bg-card/95 supports-backdrop-filter:bg-card/60 backdrop-blur border-border border-b w-full h-16">
      <div className="flex justify-between items-center mx-auto px-4 h-16 container">
        <Link className="flex items-center gap-2" to="/">
          <img alt="books" className="size-6" src="favicon.svg" />
          <span className="max-sm:hidden font-bold text-foreground text-xl">
            Library Web
          </span>
        </Link>

        <nav className="flex items-center gap-4">
          <Link search={{ tab: 'login' }} to="/auth">
            <Button className="text-foreground" variant="ghost">
              Entrar
            </Button>
          </Link>
          <Link search={{ tab: 'register' }} to="/auth">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Criar conta
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
