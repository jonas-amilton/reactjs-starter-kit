import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { authApi } from '../api/authApi';
import { setupAuthInterceptor } from '../api/setupAuthInterceptor';
import type {
  AuthUser,
  LoginCredentials,
  RegisterCredentials,
} from '../types/auth.types';
import { AuthContext } from './authContext';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const handleUnauthorized = useCallback(() => {
    setUser(null);
  }, []);

  useEffect(() => {
    return setupAuthInterceptor({ onUnauthorized: handleUnauthorized });
  }, [handleUnauthorized]);

  useEffect(() => {
    let active = true;

    authApi
      .me()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const login = async (credentials: LoginCredentials) => {
    const authenticatedUser = await authApi.login(credentials);
    setUser(authenticatedUser);
  };

  const register = async (credentials: RegisterCredentials) => {
    const authenticatedUser = await authApi.register(credentials);
    setUser(authenticatedUser);
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}