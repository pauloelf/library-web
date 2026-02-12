import { z } from 'zod'
import { roleSchema } from './role-schema'

export const meSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  role: roleSchema,
  createdAt: z.string().optional(),
})

export type Me = z.infer<typeof meSchema>
