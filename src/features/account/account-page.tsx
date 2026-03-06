import { useState } from 'react'
import { Card, CardContent } from '@/shared/ui/card'
import { AccountPageSkeleton } from './components/account-page.skeleton'
import { AuthorArea } from './components/author-area'
import { HeaderAccount } from './components/header-account'
import { UserArea } from './components/user-area'
import { useMeQuery } from './hooks/use-me-query'

export function AccountPage() {
  const { data: user, isLoading } = useMeQuery()
  const [authorBooksTotal, setAuthorBooksTotal] = useState(0)
  const [readBooksTotal, setReadBooksTotal] = useState(0)
  const [wishlistBooksTotal, setWishlistBooksTotal] = useState(0)

  if (isLoading || !user) {
    return <AccountPageSkeleton />
  }

  return (
    <main className="flex flex-col h-full min-h-[calc(100dvh-4rem)]">
      <div className="flex flex-col mx-auto px-4 py-8 container">
        <Card className="mb-8">
          <HeaderAccount user={user} />
          <CardContent>
            <div className="flex gap-6">
              {user.role === 'AUTHOR' ? (
                <div className="text-center">
                  <div className="font-bold text-foreground text-2xl">
                    {authorBooksTotal}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    Livros publicados
                  </div>
                </div>
              ) : (
                <>
                  <div className="text-center">
                    <div className="font-bold text-foreground text-2xl">
                      {readBooksTotal}
                    </div>
                    <div className="text-muted-foreground text-sm">
                      Livros lidos
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-foreground text-2xl">
                      {wishlistBooksTotal}
                    </div>
                    <div className="text-muted-foreground text-sm">
                      Na wishlist
                    </div>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <div>
          {user.role === 'AUTHOR' ? (
            <AuthorArea
              authorId={user.id}
              setAuthorBooksTotal={setAuthorBooksTotal}
            />
          ) : (
            <UserArea
              setReadBooksTotal={setReadBooksTotal}
              setWishlistBooksTotal={setWishlistBooksTotal}
              user={user}
            />
          )}
        </div>
      </div>
    </main>
  )
}
