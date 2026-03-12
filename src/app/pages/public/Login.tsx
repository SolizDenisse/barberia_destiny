import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Scissors, Mail, Lock, AlertCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        // Obtener el rol del usuario desde localStorage
        const userStr = localStorage.getItem('purostyle_user');
        if (userStr) {
          const user = JSON.parse(userStr);
          navigate(`/dashboard/${user.role}`);
        }
      } else {
        setError('Credenciales incorrectas. Intenta con: password123');
      }
    } catch (err) {
      setError('Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-cyan-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8 text-white">
          <Scissors className="size-10 text-cyan-400" />
          <div>
            <h1 className="text-3xl font-bold">Puro$tyle</h1>
            <p className="text-xs text-cyan-400">Tu estilo, nuestra pasión</p>
          </div>
        </Link>

        <Card className="border-2 border-cyan-400/20">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl">Iniciar Sesión</CardTitle>
            <CardDescription>
              Ingresa tus credenciales para acceder a tu cuenta
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="size-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 size-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 size-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-black"
                disabled={loading}
              >
                {loading ? 'Ingresando...' : 'Ingresar'}
              </Button>
            </form>

            <div className="mt-6 space-y-4">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-gray-500">
                    Cuentas de demostración
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs bg-gray-50 p-3 rounded-lg">
                <p className="font-semibold text-gray-700">Usa estas credenciales para probar:</p>
                <div className="space-y-1 text-gray-600">
                  <p><strong>Gerente:</strong> gerente@purostyle.bo</p>
                  <p><strong>Administradora:</strong> admin@purostyle.bo</p>
                  <p><strong>Barbero:</strong> diego@purostyle.bo</p>
                  <p><strong>Cliente:</strong> juan.perez@email.com</p>
                  <p className="text-cyan-600 font-semibold mt-2">Contraseña para todos: password123</p>
                </div>
              </div>

              <div className="text-center text-sm">
                <span className="text-gray-600">¿No tienes cuenta? </span>
                <Link to="/register" className="text-cyan-600 hover:text-cyan-700 font-semibold">
                  Regístrate aquí
                </Link>
              </div>

              <div className="text-center">
                <Link to="/" className="text-sm text-gray-600 hover:text-gray-900">
                  ← Volver al inicio
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
