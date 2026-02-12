import { createFileRoute, redirect } from '@tanstack/react-router'
import { getMe } from '@/features/account/api/get-me'
import { getToken } from '@/features/auth/api/token-storage'
import { FooterHome } from '@/features/home/components/footer-home'
import { HomePage } from '@/features/home/home-page'
import { HeaderUnLogged } from '@/shared/common/header-unlogged'

export const Route = createFileRoute('/')({
  beforeLoad: async () => {
    const token = getToken()
    if (!token) return

    const me = await getMe()
    if (me?.id) throw redirect({ to: '/books', from: '/' })
  },
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <HeaderUnLogged />
      <HomePage />
      <FooterHome />
    </>
  )
}
