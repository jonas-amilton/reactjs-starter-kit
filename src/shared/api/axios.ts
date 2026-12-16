import axios, { type InternalAxiosRequestConfig } from 'axios';
import { env } from '@/shared/config/env';

export const api = axios.create({
  baseURL: env.apiUrl,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const authRoutesWithoutRefresh = [
  '/auth/login',
  '/auth/register',
  '/auth/refresh',
  '/auth/logout',
];

let refreshPromise: Promise<void> | null = null;

function redirectToLogin(): void {
  const { pathname } = window.location;
  if (pathname !== '/login' && pathname !== '/register') {
    window.location.href = '/login';
  }
}

async function refreshAccessToken(): Promise<void> {
  if (!refreshPromise) {
    refreshPromise = axios
      .post(`${env.apiUrl}/auth/refresh`, null, {
        withCredentials: true,
        headers: { Accept: 'application/json' },
      })
      .then(() => undefined)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status;
    const config = error.config as RetryableRequestConfig | undefined;
    const isAuthRoute = authRoutesWithoutRefresh.some((route) =>
      config?.url?.includes(route)
    );

    if (status === 401 && config && !config._retry && !isAuthRoute) {
      config._retry = true;

      try {
        await refreshAccessToken();

        return api(config);
      } catch {
        redirectToLogin();

        return Promise.reject(error);
      }
    }

    if (status === 401 && !isAuthRoute) {
      redirectToLogin();
    }

    return Promise.reject(error);
  }
);
