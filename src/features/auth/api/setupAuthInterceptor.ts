import type { InternalAxiosRequestConfig } from 'axios'
import { api } from '@/shared/api/axios'
import { authApi } from './authApi'

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

interface SetupAuthInterceptorOptions {
  onUnauthorized: () => void
}

const AUTH_ROUTES_WITHOUT_REFRESH = [
  '/auth/login',
  '/auth/register',
  '/auth/refresh',
  '/auth/logout',
]

export function setupAuthInterceptor({
  onUnauthorized,
}: SetupAuthInterceptorOptions): () => void {
  let refreshPromise: Promise<void> | null = null

  const refreshAccessToken = async (): Promise<void> => {
    if (!refreshPromise) {
      refreshPromise = authApi.refresh().finally(() => {
        refreshPromise = null
      })
    }

    return refreshPromise
  }

  const interceptorId = api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const status = error.response?.status
      const config = error.config as RetryableRequestConfig | undefined
      const url = config?.url ?? ''
      const pathname = url.split('?')[0]
      const normalizedPath = pathname.startsWith('/')
        ? pathname
        : `/${pathname}`
      const isAuthRoute = AUTH_ROUTES_WITHOUT_REFRESH.includes(normalizedPath)

      if (status === 401 && config && !config._retry && !isAuthRoute) {
        config._retry = true

        try {
          await refreshAccessToken()
          return api(config)
        } catch (refreshError) {
          onUnauthorized()
          return Promise.reject(refreshError)
        }
      }

      if (status === 401 && !isAuthRoute) {
        onUnauthorized()
      }

      return Promise.reject(error)
    }
  )

  return () => {
    api.interceptors.response.eject(interceptorId)
  }
}
