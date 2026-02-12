import {
  createFileRoute,
  redirect,
  retainSearchParams,
} from '@tanstack/react-router'
import { z } from 'zod'
import { getMe } from '@/features/account/api/get-me'
import { getToken } from '@/features/auth/api/token-storage'
import { AuthPage } from '@/features/auth/auth-page'

const searchSchema = z.object({
  tab: z.enum(['login', 'register']).default('login'),
})

type SearchSchema = z.infer<typeof searchSchema>

export const Route = createFileRoute('/auth/')({
  search: {
    middlewares: [retainSearchParams(['tab'])],
  },
  beforeLoad: async () => {
    const token = getToken()
    if (!token) return

    const me = await getMe()
    if (me?.id) throw redirect({ to: '/books', from: '/auth/' })
  },
  component: RouteComponent,
  validateSearch: (search: SearchSchema) => z.parse(searchSchema, search),
})

function RouteComponent() {
  return <AuthPage />
}
