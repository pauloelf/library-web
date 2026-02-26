import type { Me } from '@/features/account/schemas/me-schema'
import { Skeleton } from '@/shared/ui/skeleton'

export function BooksCardSkeleton({ user }: { user: Me | undefined }) {
  return (
    <section className="flex flex-col mx-auto px-4 py-8 container">
      <div className="gap-6 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 6 }, (_, i) => i).map((i) => (
          <div className="flex flex-col gap-6 p-4 border" key={i}>
            <div>
              <div className="flex justify-between items-start gap-2">
                <div className="flex justify-center items-center bg-primary/10 rounded-md w-10 h-10 shrink-0">
                  <i className="text-primary text-xl pi pi-book" />
                </div>
                <div className="flex gap-1">
                  <Skeleton className="w-10 h-4" />
                  <Skeleton className="w-10 h-4" />
                </div>
              </div>
            </div>
            <div className="flex-1">
              <Skeleton className="mb-2 w-40 h-4" />
              <Skeleton className="w-20 h-4" />
            </div>
            {user?.role === 'AUTHOR' && (
              <div className="flex gap-2">
                <Skeleton className="size-10" />
                <Skeleton className="size-10" />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
