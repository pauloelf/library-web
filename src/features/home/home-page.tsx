import { HeroSection } from './components/hero-section'

export function HomePage() {
  return (
    <main className="flex flex-col h-full min-h-[calc(100dvh-4rem)]">
      <HeroSection />
    </main>
  )
}
