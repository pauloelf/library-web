import { z } from 'zod'
import { roleSchema } from '@/features/account/schemas/role-schema'

export const registerInputSchema = z.object({
  name: z.string().trim().min(1, 'O nome é obrigatório'),
  email: z.string().trim().email('Email inválido'),
  password: z.string().min(1, 'A senha deve ter pelo menos 6 caracteres'),
  role: roleSchema,
})

export const registerOutputSchema = z.object({
  account: z.object({
    name: z.string(),
    email: z.string(),
    role: roleSchema,
  }),
  token: z.string().min(10),
})

export type RegisterInput = z.infer<typeof registerInputSchema>
export type RegisterOutput = z.infer<typeof registerOutputSchema>
