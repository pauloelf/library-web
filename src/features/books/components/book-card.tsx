import type { Me } from '@/features/account/schemas/me-schema'
import type { Actions, Book } from '@/shared/schemas/book-schema'
import { Badge } from '@/shared/ui/badge'
import { Card, CardContent, CardFooter, CardHeader } from '@/shared/ui/card'
import { BookActions } from './book-actions'

type BookCardProps = {
  book: Book
  user: Me
  isRead: boolean
  inWishlist: boolean
  size?: 'short' | 'full'
  actionsList: Array<Actions>
}

export function BookCard({
  book,
  user,
  inWishlist,
  isRead,
  size = 'full',
  actionsList = ['inWishlist', 'isRead'],
}: BookCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start gap-2">
          <div className="flex justify-center items-center bg-primary/10 rounded-md w-10 h-10 shrink-0">
            <i className="text-primary text-xl pi pi-book" />
          </div>
          {size === 'full' && (
            <div className="flex gap-1">
              {isRead && (
                <Badge className="text-xs" variant="secondary">
                  <i className="text-xs pi pi-check" />
                  Read
                </Badge>
              )}
              {inWishlist && (
                <Badge className="text-xs" variant="outline">
                  <i className="text-xs pi pi-heart" />
                  Wishlist
                </Badge>
              )}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <h3 className="mb-2 font-semibold text-foreground text-lg line-clamp-2">
          {book.title}
        </h3>
        <p className="text-muted-foreground text-sm">by {book.author?.name}</p>
      </CardContent>
      {user?.role === 'USER' && (
        <CardFooter className="flex gap-2">
          <BookActions
            actionsList={actionsList}
            bookId={book.id}
            inWishlist={inWishlist}
            isRead={isRead}
            user={user}
          />
        </CardFooter>
      )}
    </Card>
  )
}
