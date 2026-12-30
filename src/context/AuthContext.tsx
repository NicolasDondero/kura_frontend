import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  apiFetch,
  getStoredToken,
  setStoredToken,
  setUnauthorizedHandler,
} from '../api/client';
import type { AuthSession, Clinica, Usuario } from '../types/api';

interface AuthContextValue {
  token: string | null;
  usuario: Usuario | null;
  clinica: Clinica | null;
  loading: boolean;
  setSession: (session: AuthSession) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => getStoredToken());
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [clinica, setClinica] = useState<Clinica | null>(null);
  const [loading, setLoading] = useState<boolean>(() => Boolean(getStoredToken()));

  const clearSession = useCallback(() => {
    setStoredToken(null);
    setToken(null);
    setUsuario(null);
    setClinica(null);
  }, []);

  const setSession = useCallback((session: AuthSession) => {
    setStoredToken(session.token);
    setToken(session.token);
    setUsuario(session.usuario);
    setClinica(session.clinica);
    setLoading(false);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(clearSession);
    return () => setUnauthorizedHandler(null);
  }, [clearSession]);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    apiFetch<{ usuario: Usuario; clinica: Clinica }>('/auth/me')
      .then((data) => {
        if (!cancelled) {
          setUsuario(data.usuario);
          setClinica(data.clinica);
        }
      })
      .catch(() => {
        if (!cancelled) {
          clearSession();
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token, clearSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      usuario,
      clinica,
      loading,
      setSession,
      logout: clearSession,
    }),
    [token, usuario, clinica, loading, setSession, clearSession]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider.');
  }
  return ctx;
}
