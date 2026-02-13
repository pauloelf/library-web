import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { getMe } from '@/features/account/api/get-me'
import { clearToken, getToken } from '@/features/auth/api/token-storage'
import { toAppError } from '@/shared/api/errors'
import { HeaderLogged } from '@/shared/common/header-logged'

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: async () => {
    const token = getToken()
    if (!token) {
      throw redirect({ to: '/auth', search: { tab: 'login' } })
    }

    try {
      await getMe()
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
      <HeaderLogged />
      <Outlet />
    </>
  )
}
