import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}


export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem('auth_user');
      if (stored) return JSON.parse(stored);
    } catch {}
    return null;
  });
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE = import.meta.env.VITE_API_BASE_URL as string | undefined;

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      if (!API_BASE) {
        console.error('VITE_API_BASE_URL no está definido');
        return false;
      }

      const res = await fetch(`${API_BASE}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        console.warn('Login fallo con status:', res.status);
        return false;
      }

      const data = await res.json();
      // data: { access_token, token_type, user }
      const u = data.user as User | undefined;
      if (!u || !data.access_token) {
        console.warn('Respuesta de login inesperada', data);
        return false;
      }

      setUser({ id: String((u as any).id ?? u.id), email: u.email, name: u.name });
      // Opcional: persistir token para futuras llamadas
      try {
        localStorage.setItem('auth_token', data.access_token);
        localStorage.setItem('auth_token_type', data.token_type ?? 'Bearer');
        localStorage.setItem('auth_user', JSON.stringify(u));
      } catch {}

      return true;
    } catch (e) {
      console.error('Error en login', e);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_token_type');
      localStorage.removeItem('auth_user');
    } catch {}
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};