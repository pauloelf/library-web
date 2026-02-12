import { z } from 'zod'

export const loginInputSchema = z.object({
  email: z.string().trim().email('Email inválido'),
  password: z.string().min(1, 'A senha é obrigatória'),
})

export const loginOutputSchema = z.object({
  token: z.string().min(10),
})

export type LoginInput = z.infer<typeof loginInputSchema>
export type LoginOutput = z.infer<typeof loginOutputSchema>
