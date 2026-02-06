import { toast } from 'sonner'
import { type AppError, toAppError } from '../api/errors'

export function toastApiError(
  error: AppError,
  title = 'Algo deu errado',
) {
  const err = toAppError(error)

  const resolvedTitle =
    err.status === 401 ? 'Sessão expirada' :
    err.status === 403 ? 'Nao permitido' :
    title

  toast.error(resolvedTitle, {
    description: error.message,
  })
}

export function toastSuccess(message: string) {
  toast.success(message)
}