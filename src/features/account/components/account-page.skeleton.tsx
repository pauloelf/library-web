import { Skeleton } from '@/shared/ui/skeleton'

export function AccountPageSkeleton() {
  return (
    <main className="flex flex-col h-full min-h-[calc(100dvh-4rem)]">
      <div className="flex flex-col gap-6 mx-auto px-4 py-8 container">
        <div className="flex flex-col gap-12 p-6 border rounded-lg">
          <div className="flex items-center gap-6">
            <Skeleton className="rounded-sm w-16 h-16" />

            <div className="flex-1 space-y-3">
              <Skeleton className="w-40 h-5" />
              <Skeleton className="w-56 h-4" />
              <Skeleton className="w-32 h-4" />
            </div>
          </div>

          <div className="flex gap-4">
            <div className="justify-items-center gap-2 grid w-max">
              <Skeleton className="rounded-sm w-10 h-10" />
              <Skeleton className="w-20 h-3" />
            </div>
            <div className="justify-items-center gap-2 grid w-max">
              <Skeleton className="rounded-sm w-10 h-10" />
              <Skeleton className="w-20 h-3" />
            </div>
          </div>
        </div>

        <Skeleton className="w-56 h-6" />

        <div className="gap-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div className="space-y-4 p-6 border rounded-lg" key={item}>
              <Skeleton className="rounded-md w-10 h-10" />

              <div className="space-y-2">
                <Skeleton className="w-48 h-5" />
                <Skeleton className="w-36 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
