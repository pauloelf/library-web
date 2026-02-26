import { api } from '@/shared/api/client'
import {
  type ListReadsOutput,
  listReadsOutputSchema,
} from '../schemas/list-reads-schema'

export async function listReads(): Promise<ListReadsOutput> {
  const data = await api.get<ListReadsOutput>('/reads')
  return listReadsOutputSchema.parse(data)
}
