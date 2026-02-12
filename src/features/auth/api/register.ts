import { api } from '@/shared/api/client'
import {
  type RegisterInput,
  type RegisterOutput,
  registerInputSchema,
  registerOutputSchema,
} from '../schemas/register-schema'

export async function register(input: RegisterInput) {
  const parsed = registerInputSchema.parse(input)
  const data = await api.post<RegisterOutput>('/auth/register', parsed, {
    anonymous: true,
  })
  return registerOutputSchema.parse(data)
}
