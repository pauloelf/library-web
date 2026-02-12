import { TabsNavigation } from './components/tabs-navigation'

export function AuthPage() {
  return (
    <main className="flex flex-col h-full min-h-[calc(100dvh-4rem)]">
      <div className="mx-auto mt-8">
        <div className="flex items-center gap-2 select-none">
          <img alt="books" className="size-6" src="favicon.svg" />
          <span className="font-bold text-foreground text-3xl">
            Library Web
          </span>
        </div>
      </div>
      <TabsNavigation />
    </main>
  )
}
