import { getToken } from '@/features/auth/api/token-storage'
import { type AppError, toAppError } from './errors'
import type { ApiEnvelope } from './types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

type RequestOptions = {
  method?: HttpMethod
  body?: unknown
  headers?: Record<string, string>
  anonymous?: boolean
  meta?: boolean
}

async function parseJsonSafe(res: Response): Promise<unknown | null> {
  try {
    return await res.json()
  } catch {
    return null
  }
}

function buildUrl(path: string) {
  if (path.startsWith('http')) return path
  return `${API_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`
}

export async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const {
    method = 'GET',
    body,
    headers = {},
    anonymous = false,
    meta = false,
  } = options

  const token = anonymous ? null : getToken()

  const init: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  }

  try {
    const res = await fetch(buildUrl(path), init)
    const payload = (await parseJsonSafe(res)) as ApiEnvelope<T> | null

    if (!res.ok) {
      const message =
        payload?.error?.message || `Falha na requisição - Status ${res.status}`

      const err: AppError = {
        status: res.status,
        message,
        code: payload?.error?.code,
        details: payload?.error?.details ?? payload,
      }

      throw err
    }

    if (payload && typeof payload === 'object' && 'data' in payload) {
      const maybeError = payload.error
      if (maybeError) {
        throw {
          status: res.status,
          message: maybeError?.message ?? 'Erro inesperado na API',
          code: maybeError?.code,
          details: maybeError?.details,
        } satisfies AppError
      }

      if (meta) return payload as T

      return payload?.data as T
    }

    return payload as T
  } catch (err) {
    throw toAppError(
      err,
      'Erro de rede. Verifique sua conexão e tente novamente.',
    )
  }
}

export const api = {
  get: <T>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>) => {
    return request<T>(path, { ...options, method: 'GET' })
  },

  post: <T>(
    path: string,
    body: unknown,
    options?: Omit<RequestOptions, 'method' | 'body'>,
  ) => {
    return request<T>(path, { ...options, method: 'POST', body })
  },

  put: <T>(
    path: string,
    body: unknown,
    options?: Omit<RequestOptions, 'method' | 'body'>,
  ) => {
    return request<T>(path, { ...options, method: 'PUT', body })
  },

  patch: <T>(
    path: string,
    body: unknown,
    options?: Omit<RequestOptions, 'method' | 'body'>,
  ) => {
    return request<T>(path, { ...options, method: 'PATCH', body })
  },

  delete: <T>(
    path: string,
    options?: Omit<RequestOptions, 'method' | 'body'>,
  ) => {
    return request<T>(path, { ...options, method: 'DELETE' })
  },
}
