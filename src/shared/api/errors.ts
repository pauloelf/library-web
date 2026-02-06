export type AppError = {
  status: number
  message: string
  code?: string
  details?: unknown
  cause?: unknown
}

export function isAppError(err: unknown): err is AppError {
  return (
    typeof err === 'object' &&
    err != null &&
    'status' in err &&
    'message' in err &&
    typeof (err as any).status === 'number' &&
    typeof (err as any).message === 'string'
  )
}

export function toAppError(
  err: unknown,
  fallbackMessage = 'Ocorreu um erro inesperado. Por favor, tente novamente.',
): AppError {
  if (isAppError(err)) return err

  if (err instanceof Error) {
    return {
      status: 0,
      message: err.message || fallbackMessage,
      cause: err,
    }
  }

  return {
    status: 0,
    message: fallbackMessage,
    cause: err,
  }
}
