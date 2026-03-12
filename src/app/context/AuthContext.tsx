import React, { createContext, useContext, useState, useEffect } from 'react';
import { authenticateUser, getUserByEmail, User, UserRole } from '../../data/security';

type AuthUser = Omit<User, 'passwordHash'>;

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (email: string, password: string, nombre: string, telefono: string) => Promise<boolean>;
  isAuthenticated: boolean;
  previewMode: UserRole | null;
  setPreviewMode: (role: UserRole | null) => void;
  effectiveRole: UserRole | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [previewMode, setPreviewMode] = useState<UserRole | null>(null);

  // Cargar usuario desde localStorage al iniciar
  useEffect(() => {
    const storedUser = localStorage.getItem('purostyle_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error al cargar usuario:', error);
        localStorage.removeItem('purostyle_user');
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const authenticatedUser = authenticateUser(email, password);
    
    if (authenticatedUser) {
      setUser(authenticatedUser);
      localStorage.setItem('purostyle_user', JSON.stringify(authenticatedUser));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUser(null);
    setPreviewMode(null);
    localStorage.removeItem('purostyle_user');
  };

  const register = async (
    email: string,
    password: string,
    nombre: string,
    telefono: string
  ): Promise<boolean> => {
    // Verificar si el email ya existe
    const existingUser = getUserByEmail(email);
    if (existingUser) {
      return false;
    }

    // En una aplicación real, esto se haría en el backend
    // Por ahora simulamos el registro creando un usuario temporal
    const newUser: AuthUser = {
      id: `usr_cliente_${Date.now()}`,
      email,
      role: 'cliente',
      nombre,
      telefono,
      createdAt: new Date().toISOString(),
      activo: true,
    };

    setUser(newUser);
    localStorage.setItem('purostyle_user', JSON.stringify(newUser));
    return true;
  };

  const effectiveRole = previewMode || user?.role || null;

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,
        isAuthenticated: !!user,
        previewMode,
        setPreviewMode,
        effectiveRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
}
