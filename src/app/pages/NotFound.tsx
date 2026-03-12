import { Link } from 'react-router';
import { Home, Scissors } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-cyan-900 flex items-center justify-center p-4">
      <div className="text-center text-white">
        <Scissors className="size-24 text-cyan-400 mx-auto mb-6" />
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <h2 className="text-2xl mb-4">Página no encontrada</h2>
        <p className="text-gray-400 mb-8">La página que buscas no existe o ha sido movida</p>
        <Link to="/">
          <Button className="bg-cyan-500 hover:bg-cyan-600 text-black">
            <Home className="mr-2 size-4" />
            Volver al Inicio
          </Button>
        </Link>
      </div>
    </div>
  );
}
