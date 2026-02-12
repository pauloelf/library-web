import { z } from 'zod'

export const roleSchema = z.enum(['USER', 'AUTHOR'])

export type RoleSchema = z.infer<typeof roleSchema>
