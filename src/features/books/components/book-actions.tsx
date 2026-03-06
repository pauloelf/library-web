import { useQueryClient } from '@tanstack/react-query'
import type { Me } from '@/features/account/schemas/me-schema'
import type { Actions } from '@/shared/schemas/book-schema'
import { Button } from '@/shared/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/shared/ui/tooltip'
import { cn } from '@/shared/utils/cn'
import { useAddBookAsRead } from '../hooks/use-add-as-read'
import { useAddBookToWishlist } from '../hooks/use-add-wishlist'
import { useRemoveBookAsRead } from '../hooks/use-remove-as-read'
import { useRemoveBookFromWishlist } from '../hooks/use-remove-wishlist'

type BookActionsProps = {
  user: Me
  bookId: string
  isRead: boolean
  inWishlist: boolean
  actionsList: Array<Actions>
}

export function BookActions({
  user,
  bookId,
  inWishlist,
  isRead,
  actionsList = ['inWishlist', 'isRead'],
}: BookActionsProps) {
  const addBookToWishlist = useAddBookToWishlist(user?.id)
  const removeBookFromWishlist = useRemoveBookFromWishlist(user?.id)
  const addBookAsRead = useAddBookAsRead(user?.id)
  const removeBookAsRead = useRemoveBookAsRead(user?.id)

  const queryClient = useQueryClient()

  const marks: Record<Actions, boolean> = {
    isRead,
    inWishlist,
  }

  const actions = [
    {
      id: 'isRead',
      mark: {
        trigger: 'pi-check',
        content: 'Marcar como lido',
      },
      unmark: {
        trigger: 'pi-times',
        content: 'Desmarcar como lido',
      },
    },
    {
      id: 'inWishlist',
      mark: {
        trigger: 'pi-heart',
        content: 'Adicionar a wishlist',
      },
      unmark: {
        trigger: 'pi-heart-fill',
        content: 'Remover da wishlist',
      },
    },
  ] as const

  function handleMark(id: Actions, isActive: boolean) {
    if (id === 'isRead') {
      isActive
        ? removeBookAsRead.mutateAsync({ bookId })
        : addBookAsRead.mutateAsync({ bookId })
    }

    if (id === 'inWishlist') {
      isActive
        ? removeBookFromWishlist.mutate({ bookId })
        : addBookToWishlist.mutate({ bookId })
    }
  }

  return (
    <TooltipProvider>
      {actions.map(({ id, mark, unmark }) => {
        if (!actionsList.includes(id)) return null

        return (
          <Tooltip key={`${bookId}-${id}-${marks[id]}`}>
            <TooltipTrigger asChild>
              <Button
                disabled={!!queryClient.isMutating()}
                onClick={() => handleMark(id, marks[id])}
                size="icon"
                variant={marks[id] ? 'default' : 'secondary'}
              >
                <i
                  className={cn(
                    'text-base pi',
                    marks[id] ? unmark.trigger : mark.trigger,
                  )}
                />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {marks[id] ? unmark.content : mark.content}
            </TooltipContent>
          </Tooltip>
        )
      })}
    </TooltipProvider>
  )
}
