export type ApiSuccess<T> = {
  data: T
  meta?: Record<string, unknown>
  error?: null
}

export type ApiFailure = {
  data?: null
  meta?: Record<string, unknown>
  error: {
    message: string
    code?: string
    details?: unknown
  }
}

export type ApiEnvelope<T> = ApiSuccess<T> | ApiFailure
