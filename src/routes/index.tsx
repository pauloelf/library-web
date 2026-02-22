import { createFileRoute, redirect } from '@tanstack/react-router'
import { getMe } from '@/features/account/api/get-me'
import { clearToken, getToken } from '@/features/auth/api/token-storage'
import { FooterHome } from '@/features/home/components/footer-home'
import { HomePage } from '@/features/home/home-page'
import { toAppError } from '@/shared/api/errors'
import { HeaderUnLogged } from '@/shared/common/header-unlogged'

export const Route = createFileRoute('/')({
  beforeLoad: async () => {
    const token = getToken()
    if (!token) return

    try {
      const me = await getMe()
      if (me.id) throw redirect({ to: '/books', from: '/' })
    } catch (err) {
      const error = toAppError(err)
      if (error.status === 401) {
        clearToken()
        throw redirect({ to: '/auth', search: { tab: 'login' } })
      }

      throw err
    }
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
