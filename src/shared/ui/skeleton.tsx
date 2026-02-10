import { cn } from '@/shared/utils/cn'

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('bg-accent rounded-sm animate-pulse', className)}
      data-slot="skeleton"
      {...props}
    />
  )
}

export { Skeleton }
