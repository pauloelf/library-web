import { api } from '@/shared/api/client'
import {
  type LoginInput,
  type LoginOutput,
  loginInputSchema,
  loginOutputSchema,
} from '../schemas/login-schema'

export async function login(input: LoginInput) {
  const parsed = loginInputSchema.parse(input)
  const data = await api.post<LoginOutput>('/auth/login', parsed, {
    anonymous: true,
  })
  return loginOutputSchema.parse(data)
}
