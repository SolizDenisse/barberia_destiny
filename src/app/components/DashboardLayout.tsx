import { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router';
import { Scissors, LogOut, Home, User } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../context/AuthContext';
import { Badge } from './ui/badge';

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
}

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const { user, logout, previewMode } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'gerente':
        return 'bg-purple-500';
      case 'administradora':
        return 'bg-pink-500';
      case 'barbero':
        return 'bg-blue-500';
      case 'cliente':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'gerente':
        return 'Gerente';
      case 'administradora':
        return 'Administradora';
      case 'barbero':
        return 'Barbero';
      case 'cliente':
        return 'Cliente';
      default:
        return role;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-black text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <Scissors className="size-8 text-cyan-400" />
              <div>
                <h1 className="text-xl font-bold">Puro$tyle</h1>
                <p className="text-xs text-cyan-400">Panel de Control</p>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{user?.nombre}</p>
                  <Badge className={`${getRoleBadgeColor(user?.role || '')} text-white`}>
                    {getRoleLabel(user?.role || '')}
                  </Badge>
                </div>
                {previewMode && (
                  <Badge className="mt-1 bg-yellow-500 text-black text-xs">
                    Vista Previa: {getRoleLabel(previewMode)}
                  </Badge>
                )}
              </div>

              <div className="flex gap-2">
                <Link to="/">
                  <Button variant="outline" size="sm" className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black">
                    <Home className="size-4 mr-1" />
                    Inicio
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="border-red-400 text-red-400 hover:bg-red-400 hover:text-white"
                >
                  <LogOut className="size-4 mr-1" />
                  Salir
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
          <p className="text-gray-600">
            Hoy es {new Date().toLocaleDateString('es-BO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        {children}
      </main>
    </div>
  );
}
