import { z } from 'zod'
import { roleSchema } from '@/features/account/schemas/role-schema'

export const authorSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email().optional(),
  role: roleSchema.optional(),
  createdAt: z.string().optional(),
})

export type Author = z.infer<typeof authorSchema>
