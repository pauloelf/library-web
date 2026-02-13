import { Skeleton } from '../ui/skeleton'

export function HeaderLoggedSkeleton() {
  return (
    <header className="top-0 z-50 sticky bg-card/95 supports-backdrop-filter:bg-card/60 backdrop-blur border-border border-b w-full h-16">
      <div className="flex justify-between items-center mx-auto px-4 h-16 container">
        <div />

        <nav className="flex items-center gap-4">
          <Skeleton className="w-16 h-6" />
          <Skeleton className="w-16 h-6" />
          <Skeleton className="w-16 h-6" />
        </nav>
      </div>
    </header>
  )
}
