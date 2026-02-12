import { api } from '@/shared/api/client'
import { type Me, meSchema } from '../schemas/me-schema'

export async function getMe(): Promise<Me> {
  const data = await api.get<Me>('/accounts/me')
  return meSchema.parse(data)
}
